import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { FeedRule } from 'maglev-engine';
import { useTheme } from '../../context/ThemeContext';
import { ThemeColors, radius, spacing, type } from '../../constants/theme';
import { Button, Chip, ListRow, Sheet, TextField, Toggle } from '../ui';
import type { Feed, FeedItem } from '../../utils/feeds';
import { isInvalidPattern, matchItem } from '../../utils/feedRules';

const PREVIEW_MAX = 8;

export interface RuleEditorSheetProps {
  visible: boolean;
  rule: FeedRule;
  isNew: boolean;
  feeds: Feed[];
  /** Items from the feeds as currently loaded, by feed id. Missing means not loaded yet. */
  itemsByFeed: Record<string, FeedItem[] | undefined>;
  onClose: () => void;
  onSave: (rule: FeedRule) => void;
  onDelete?: () => void;
}

export function RuleEditorSheet({ visible, rule, isNew, feeds, itemsByFeed, onClose, onSave, onDelete }: RuleEditorSheetProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [draft, setDraft] = useState<FeedRule>(rule);

  useEffect(() => {
    if (visible) setDraft(rule);
  }, [visible, rule]);

  const set = (patch: Partial<FeedRule>) => setDraft((d) => ({ ...d, ...patch }));
  const allFeeds = draft.feedIds.length === 0;
  const toggleFeed = (id: string) =>
    set({ feedIds: draft.feedIds.includes(id) ? draft.feedIds.filter((f) => f !== id) : [...draft.feedIds, id] });

  const watched = allFeeds ? feeds : feeds.filter((f) => draft.feedIds.includes(f.id));
  const loaded = watched.some((f) => itemsByFeed[f.id]);
  const matches = useMemo(() => {
    const out: FeedItem[] = [];
    for (const f of watched) {
      for (const item of itemsByFeed[f.id] ?? []) if (matchItem(draft, item.title).match) out.push(item);
    }
    return out;
  }, [watched, itemsByFeed, draft]);

  const badInclude = isInvalidPattern(draft.include);
  const badExclude = isInvalidPattern(draft.exclude);
  const noInclude = draft.include.trim() === '';
  const canSave = !noInclude && !badInclude && !badExclude;

  return (
    <Sheet visible={visible} onClose={onClose} title={isNew ? 'New rule' : 'Edit rule'} scroll={false}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.field}>
          <TextField
            onSurface
            label="שם"
            value={draft.name}
            onChangeText={(name) => set({ name })}
            placeholder="לדוגמה, הסדרה שלי ב-1080p"
            size="lg"
            accessibilityLabel="שם הכלל"
          />
        </View>

        <Text style={styles.label}>פידים למעקב</Text>
        <View style={styles.wrap}>
          <Chip label="כל הפידים" selected={allFeeds} onPress={() => set({ feedIds: [] })} />
          {feeds.map((f) => (
            <Chip key={f.id} label={f.name} selected={draft.feedIds.includes(f.id)} onPress={() => toggleFeed(f.id)} />
          ))}
        </View>

        <View style={styles.field}>
          <TextField
            onSurface
            label="הכותרת חייבת לכלול"
            value={draft.include}
            onChangeText={(include) => set({ include })}
            placeholder="שם הסדרה 1080p"
            mono
            size="lg"
            help="כל המילים חייבות להופיע. למתקדמים: אפשר לציין תבנית בפורמט /pattern/."
            error={badInclude ? 'התבנית אינה תקינה, ולכן לא תימצא אף התאמה.' : noInclude && draft.include !== '' ? 'יש להזין לפחות מילה אחת.' : undefined}
            accessibilityLabel="מילים שהכותרת חייבת לכלול"
          />
        </View>

        <View style={styles.field}>
          <TextField
            onSurface
            label="דלג על כותרות עם"
            value={draft.exclude}
            onChangeText={(exclude) => set({ exclude })}
            placeholder="cam hdts"
            mono
            size="lg"
            help="מספיק שאחת מהמילים תופיע כדי לדלג על הפריט."
            error={badExclude ? 'התבנית אינה תקינה, ולכן לא ידולג אף פריט.' : undefined}
            accessibilityLabel="מילים שגורמות לדלג על כותרת"
          />
        </View>

        <View style={styles.toggles}>
          <ListRow
            title="דלג על פרקים שכבר יש לי"
            subtitle="קבל כל פרק פעם אחת, גם כשמופיעות איכויות אחרות."
            accessory={
              <Toggle
                value={draft.episodes === 'new_only'}
                onValueChange={(on) => set({ episodes: on ? 'new_only' : 'all' })}
                accessibilityLabel="דלג על פרקים שכבר יש לי"
              />
            }
          />
          <ListRow
            title="התחל במצב מושהה"
            subtitle="torrents שנוספו ממתינים עד שתמשיך אותם."
            accessory={<Toggle value={draft.startPaused} onValueChange={(startPaused) => set({ startPaused })} accessibilityLabel="התחל במצב מושהה" />}
          />
          <ListRow
            title="הכלל פועל"
            accessory={<Toggle value={draft.enabled} onValueChange={(enabled) => set({ enabled })} accessibilityLabel="הכלל פועל" />}
          />
        </View>

        <Text style={styles.label}>תצוגה מקדימה</Text>
        {watched.length === 0 ? (
          <Text style={styles.hint}>הוסף פיד בלשונית הפידים כדי לראות מה הכלל הזה יתפוס.</Text>
        ) : !loaded ? (
          <Text style={styles.hint}>טוען פידים</Text>
        ) : noInclude ? (
          <Text style={styles.hint}>הוסף לפחות מילה אחת כדי לראות התאמות.</Text>
        ) : matches.length === 0 ? (
          <Text style={styles.hint}>כרגע שום דבר בפידים שלך לא תואם.</Text>
        ) : (
          <View style={styles.preview} accessibilityLiveRegion="polite">
            <Text style={styles.previewCount}>{`${matches.length} ${matches.length === 1 ? 'item matches' : 'items match'} right now`}</Text>
            {matches.slice(0, PREVIEW_MAX).map((m) => (
              <Text key={`${m.feedId}:${m.id}`} style={styles.previewItem} numberOfLines={2}>
                {m.title}
              </Text>
            ))}
            {matches.length > PREVIEW_MAX ? <Text style={styles.hint}>{`ועוד ${matches.length - PREVIEW_MAX}`}</Text> : null}
          </View>
        )}
        <Text style={styles.hint}>פריטים חדשים מתווספים כשהפידים נבדקים. פריטים שכבר בפיד עכשיו לא יורדים.</Text>

        <View style={styles.actions}>
          {onDelete && !isNew ? <Button label="מחק" variant="danger" onPress={onDelete} /> : null}
          <View style={styles.spacer} />
          <Button label="ביטול" variant="ghost" onPress={onClose} />
          <Button
            label="שמור"
            disabled={!canSave}
            onPress={() => onSave({ ...draft, name: draft.name.trim() || draft.include.trim().slice(0, 40) })}
          />
        </View>
      </ScrollView>
    </Sheet>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    label: { ...type.body, fontSize: type.size.md, color: c.textMuted, marginTop: spacing.md, marginBottom: spacing.sm },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    field: { marginTop: spacing.md },
    hint: { ...type.body, fontSize: type.size.sm, color: c.textMuted, marginTop: spacing.xs },
    toggles: { marginTop: spacing.md },
    preview: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: c.border, backgroundColor: c.bg },
    previewCount: { ...type.bodyStrong, fontSize: type.size.md, color: c.accentText },
    previewItem: { ...type.mono, fontSize: type.size.sm, color: c.text },
    actions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xl },
    spacer: { flex: 1 },
  });
