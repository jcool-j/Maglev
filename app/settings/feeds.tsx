import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { maglevEngine } from 'maglev-engine';
import type { FeedAutomationStatus, FeedRule } from 'maglev-engine';
import { useTheme } from '../../context/ThemeContext';
import { ThemeColors, spacing, type } from '../../constants/theme';
import { Button, ListRow, SectionHeader, Toggle } from '../../components/ui';
import { Caption, Card, ChipGroup, SettingsPage } from '../../components/settings/SettingsParts';
import { RuleEditorSheet } from '../../components/feeds/RuleEditorSheet';
import { Feed, FeedItem, fetchFeed, loadFeeds, relativeTime } from '../../utils/feeds';
import { INTERVALS, newFeedRule, updateFeedAutomation, useFeedAutomation } from '../../utils/prefs/feedAutomation';

const STATUS_REFRESH_MS = 20_000;
/** Let the push transition finish before reading storage or calling native (InteractionManager is gone from RN 0.88). */
const SETTLE_MS = 250;

function ruleSubtitle(r: FeedRule, feeds: Feed[]): string {
  const where = r.feedIds.length === 0 ? 'All feeds' : feeds.filter((f) => r.feedIds.includes(f.id)).map((f) => f.name).join(', ') || 'Feed removed';
  return `${r.include.trim() || 'Anything'} · ${where}`;
}

export default function AutoDownloadSettings() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [auto] = useFeedAutomation();
  // The saved feed list is read after the transition, not during the first render.
  const [loadedFeeds, setFeeds] = useState<Feed[] | null>(null);
  const feeds = useMemo(() => loadedFeeds ?? [], [loadedFeeds]);
  const [itemsByFeed, setItemsByFeed] = useState<Record<string, FeedItem[] | undefined>>({});
  const [status, setStatus] = useState<FeedAutomationStatus | null>(null);
  const [checking, setChecking] = useState(false);
  const [editing, setEditing] = useState<{ rule: FeedRule; isNew: boolean } | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setFeeds(loadFeeds()), SETTLE_MS);
    return () => clearTimeout(t);
  }, []);

  // Load the feeds once so the rule editor can preview matches.
  useEffect(() => {
    let alive = true;
    for (const f of feeds) {
      fetchFeed(f.url)
        .then((p) => {
          if (alive) setItemsByFeed((prev) => ({ ...prev, [f.id]: p.items.map((i) => ({ ...i, feedId: f.id })) }));
        })
        .catch(() => {
          if (alive) setItemsByFeed((prev) => ({ ...prev, [f.id]: [] }));
        });
    }
    return () => {
      alive = false;
    };
  }, [feeds]);

  const refresh = useCallback(async () => {
    try {
      setStatus(await maglevEngine.getFeedAutomationStatus());
    } catch {
      setStatus(null);
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(() => void refresh(), SETTLE_MS);
    const timer = setInterval(() => void refresh(), STATUS_REFRESH_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [refresh]);

  const checkNow = async () => {
    setChecking(true);
    try {
      await maglevEngine.runFeedCheckNow();
      // The check runs in the background; look again once it has had time to start.
      setTimeout(() => void refresh(), 2500);
    } catch {
      // Status below keeps showing the last known state.
    } finally {
      setChecking(false);
    }
  };

  const saveRule = (rule: FeedRule) => {
    updateFeedAutomation((p) => ({
      rules: p.rules.some((r) => r.id === rule.id) ? p.rules.map((r) => (r.id === rule.id ? rule : r)) : [...p.rules, rule],
    }));
    setEditing(null);
  };

  const deleteRule = (id: string) => {
    updateFeedAutomation((p) => ({ rules: p.rules.filter((r) => r.id !== id) }));
    setEditing(null);
  };

  return (
    <SettingsPage title="הורדה אוטומטית">
      <Stack.Screen options={{ headerShown: false }} />
      <Card>
        <ListRow
          icon="feeds"
          title="הורד פריטים חדשים אוטומטית"
          subtitle="בודק את הפידים שלך ברקע ומוסיף torrents תואמים."
          accessory={
            <Toggle
              value={auto.enabled}
              onValueChange={(enabled) => updateFeedAutomation({ enabled })}
              accessibilityLabel="הורד פריטים חדשים אוטומטית"
            />
          }
        />
      </Card>

      <ChipGroup
        label="בדוק כל"
        options={INTERVALS.map((m) => ({ value: m, label: `${m} min` }))}
        value={auto.intervalMins}
        onChange={(intervalMins) => updateFeedAutomation({ intervalMins })}
      />

      <View style={styles.section}>
        <SectionHeader title="כללים" />
        {loadedFeeds !== null && feeds.length === 0 ? (
          <Caption>אתה עדיין לא עוקב אחרי פידים. הוסף אחד בלשונית הפידים, ואז צור כאן כלל.</Caption>
        ) : null}
        {auto.rules.length === 0 ? (
          feeds.length > 0 ? <Caption>עדיין אין כללים. כלל בוחר אילו פריטים חדשים להוריד.</Caption> : null
        ) : (
          <Card>
            {auto.rules.map((r) => (
              <ListRow
                key={r.id}
                title={r.name || 'Untitled rule'}
                subtitle={ruleSubtitle(r, feeds)}
                value={r.enabled ? undefined : 'Off'}
                onPress={() => setEditing({ rule: r, isNew: false })}
              />
            ))}
          </Card>
        )}
        {feeds.length > 0 ? (
          <Button label="הוסף כלל" icon="plus" variant="secondary" onPress={() => setEditing({ rule: newFeedRule(), isNew: true })} />
        ) : (
          <Button label="פתח פידים" icon="feeds" variant="secondary" onPress={() => router.navigate('/(tabs)/feeds')} />
        )}
      </View>

      <View style={styles.section}>
        <SectionHeader title="מצב" />
        <Card>
          <ListRow title="נבדק לאחרונה" value={status?.lastRunAt ? relativeTime(status.lastRunAt) : 'Not yet'} />
          <ListRow title="נוספו עד כה" value={String(status?.addedTotal ?? 0)} />
          <ListRow title="ממתינים להוספה" value={String(status?.pending ?? 0)} />
        </Card>
        {status?.lastError ? (
          <Text style={styles.error} accessibilityRole="alert">
            {status.lastError}
          </Text>
        ) : null}
        <Button label="בדוק עכשיו" icon="recheck" variant="secondary" loading={checking} onPress={checkNow} />
      </View>

      {editing ? (
        <RuleEditorSheet
          visible
          rule={editing.rule}
          isNew={editing.isNew}
          feeds={feeds}
          itemsByFeed={itemsByFeed}
          onClose={() => setEditing(null)}
          onSave={saveRule}
          onDelete={() => deleteRule(editing.rule.id)}
        />
      ) : null}
    </SettingsPage>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    section: { gap: spacing.sm },
    error: { ...type.body, fontSize: type.size.md, color: c.danger },
  });
