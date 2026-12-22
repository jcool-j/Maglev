import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, Linking, NativeScrollEvent, NativeSyntheticEvent, ScrollView, ScrollViewInstance, StyleSheet, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { maglevEngine } from 'maglev-engine';
import { useSettings } from '../../context/SettingsContext';
import { useEngineActions, useEngineState } from '../../context/EngineContext';
import { Banner, EDGES_NO_BOTTOM, ListRow, Screen, SectionHeader } from '../../components/ui';
import { BottomFade, MoreBelowPill } from '../../components/settings/MoreBelow';
import { getMoreHintSeen, markMoreHintSeen, nearEnd } from '../../utils/prefs/moreHint';
import { PixelIconName } from '../../components/PixelIcon';
import { useSearchPrefs } from '../../utils/prefs/search';
import { scheduleSummary, useSchedule } from '../../utils/prefs/schedule';
import { feedAutomationSummary, useFeedAutomation } from '../../utils/prefs/feedAutomation';
import { useAssistantPrefs } from '../../utils/prefs/assistantApp';
import { useBrowserPrefs } from '../../utils/prefs/browser';
import { Card, formatLimit, friendlyPath } from '../../components/settings/SettingsParts';
import { spacing } from '../../constants/theme';
import { audioCopy, banners, watchCopy } from '../../constants/copy';
import { useWatches } from '../../utils/watch/store';
import { useUpdatePrefs } from '../../utils/prefs/update';
import { useStatsPrefs } from '../../utils/stats/prefs';
import { useLinkDownloadPrefs } from '../../utils/prefs/linkDownloads';
import { useSubtitleSettings } from '../../components/subtitles-settings/useSubtitleSettings';
import { tipsCopy } from '../../constants/tipsCopy';
import { debridSettingsCopy } from '../../constants/debridSettingsCopy';
import { hubValue, useDebridAccounts } from '../../utils/debridAccounts';
import { debridOn } from '../../utils/debridAdd';
import { SettingsFocusProvider } from '../../components/settings/settingsFocus';
import { SETTINGS_INDEX, settingFocusTarget } from '../../utils/settingsIndex';
import { StopMaglevDialog, StopMaglevRow } from '../../components/settings/StopMaglev';
import { SettingsSearchField, SettingsSearchResults } from '../../components/settings/SettingsSearch';

const ACCENT_LABEL = {
  lime: 'ירוק ליים',
  cyan: 'טורקיז',
  pink: 'ורוד',
  orange: 'כתום',
  violet: 'סגול',
  blue: 'כחול',
  amber: 'ענבר',
  mint: 'ירוק מנטה',
} as const;
const MODE_LABEL = { oled: 'OLED', dim: 'כהה', light: 'בהיר', system: 'לפי המערכת' } as const;

interface RowSpec {
  icon: PixelIconName;
  title: string;
  value: string;
  route: string;
}

/** One settings row. Memoised so a telemetry tick or an unrelated change never re-renders the list. */
const SettingsRow = React.memo(function SettingsRow({ icon, title, value, route }: RowSpec) {
  const router = useRouter();
  const onPress = useCallback(() => router.push(`/settings/${route}` as never), [router, route]);
  return <ListRow icon={icon} title={title} value={value} onPress={onPress} />;
});

/** Stats row: opens the Stats screen, which lives outside /settings. The year card is shared from Stats itself. */
function StatsRow() {
  const keep = useStatsPrefs().keepStats;
  const router = useRouter();
  const onPress = useCallback(() => router.push('/stats' as never), [router]);
  return <ListRow icon="grid" title="סטטיסטיקות" value={keep ? "ההורדות שלך לפי יום" : 'Off'} onPress={onPress} />;
}

/** Debrid row: what Kotlin saved about the accounts, read again each time Settings comes into view. It makes no call to a service. */
function DebridRow() {
  const { settings } = useSettings();
  const { accounts, reload } = useDebridAccounts();
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );
  return <SettingsRow icon="cloud" title={debridSettingsCopy.rowTitle} value={hubValue(accounts, debridOn(settings.debrid))} route="debrid" />;
}

/** Storage row: the only row that reads the engine, kept apart so the rest of the list stays still. */
function StorageRow() {
  const { settings } = useSettings();
  const { storageStatus, defaultStoragePath } = useEngineState();
  const folder = settings.downloadFolder?.displayName ?? friendlyPath(storageStatus?.path || defaultStoragePath);
  return <SettingsRow icon="folder" title="אחסון" value={folder} route="storage" />;
}

/** Warning banners. Reads engine state itself, so engine ticks re-render only this block. */
function NeedsAttention() {
  const { permissionStatus, storageStatus, configWarning } = useEngineState();
  const { refreshPermissions } = useEngineActions();
  const router = useRouter();
  const attention = useMemo(() => {
    const items: React.ReactElement[] = [];
    if (configWarning) {
      items.push(<Banner key="config" tone="warning" title={configWarning} />);
    }
    if (permissionStatus?.notifications === 'denied') {
      items.push(
        <Banner
          key="notif"
          tone="warning"
          title={banners.settings.notificationsOff.title}
          body={banners.settings.notificationsOff.body}
          actionLabel="פתח הגדרות"
          onAction={() => void Linking.openSettings()}
          actionBeside
        />,
      );
    }
    if (permissionStatus && !permissionStatus.batteryUnrestricted) {
      items.push(
        <Banner
          key="battery"
          tone="warning"
          title={banners.settings.batteryRestricted.title}
          actionLabel="לאפשר"
          onAction={() => void maglevEngine.openBatterySettings().then(refreshPermissions)}
        />,
      );
    }
    if (permissionStatus?.legacyStorage === 'denied') {
      items.push(
        <Banner
          key="legacy"
          tone="warning"
          title={banners.settings.legacyStorageDenied.title}
          body={banners.settings.legacyStorageDenied.body}
          actionLabel="אפשר גישה"
          actionBeside
          onAction={() => void maglevEngine.requestLegacyStorage().then(refreshPermissions)}
        />,
      );
    }
    if (storageStatus?.safLost) {
      items.push(
        <Banner
          key="saf"
          tone="danger"
          title={banners.storage.folderAccessLost.title}
          body={banners.storage.folderAccessLost.body}
          actionLabel="בחר שוב"
          actionBeside
          onAction={() => router.push('/settings/storage')}
        />,
      );
    } else if (storageStatus?.fallback) {
      items.push(
        <Banner
          key="fallback"
          tone="info"
          title={banners.storage.appStorageFallback.title}
          body={banners.storage.appStorageFallback.body}
          actionLabel="בחר תיקייה"
          actionBeside
          onAction={() => router.push('/settings/storage')}
        />,
      );
    }
    return items;
  }, [permissionStatus, storageStatus, refreshPermissions, configWarning, router]);

  if (attention.length === 0) return null;
  return (
    <View style={styles.section}>
      <SectionHeader title="דורש תשומת לב" />
      {attention}
    </View>
  );
}

const APP_VERSION = Constants.expoConfig?.version ?? '';

export default function SettingsIndex() {
  const { settings } = useSettings();
  const { permissionStatus } = useEngineState();
  const [searchPrefs] = useSearchPrefs();
  const [schedule] = useSchedule();
  const [feedAuto] = useFeedAutomation();
  const assistant = useAssistantPrefs();
  const watches = useWatches();
  const [browserPrefs] = useBrowserPrefs();
  const [updatePrefs] = useUpdatePrefs();
  const [linkPrefs] = useLinkDownloadPrefs();
  const [subtitles] = useSubtitleSettings();
  const [query, setQuery] = useState('');
  const [stopOpen, setStopOpen] = useState(false);
  const router = useRouter();
  // A search result that points at a row on this tab (Stop Maglev) arrives as a focus param.
  const { focus } = useLocalSearchParams<{ focus?: string }>();
  const focusTarget = useMemo(() => {
    const entry = focus ? SETTINGS_INDEX.find((e) => e.id === focus) : null;
    return entry ? settingFocusTarget(entry) : null;
  }, [focus]);
  const contentRef = useRef<React.ComponentRef<typeof View>>(null);
  const clearFocus = useCallback(() => {
    try {
      router.setParams({ focus: undefined } as never);
    } catch {
      // The navigator is not mounted yet; the param only stops a second scroll on return.
    }
  }, [router]);
  // The result sits under the search box, and the rows are not shown while a query is typed, so leave search first.
  useEffect(() => {
    if (focus) setQuery('');
  }, [focus]);
  // Coming back from a result: empty field, no keyboard, so one Back press leaves as expected.
  useFocusEffect(
    useCallback(() => {
      setQuery('');
      Keyboard.dismiss();
    }, []),
  );
  const searching = query.trim().length > 0;
  const { bandwidth: b, network: n, power: p, appearance: a } = settings;

  // Strings only, so the memoised rows below see equal props until a value really changes.
  const limits =
    b.downloadLimitBytesPerSec <= 0 && b.uploadLimitBytesPerSec <= 0
      ? 'Unlimited'
      : `↓ ${formatLimit(b.downloadLimitBytesPerSec)} · ↑ ${formatLimit(b.uploadLimitBytesPerSec)}`;
  const power =
    p.batteryCutoffThreshold > 0
      ? `השהה מתחת ל-${p.batteryCutoffThreshold}%`
      : p.downloadOnlyWhileCharging
        ? "בטעינה בלבד"
        : 'Off';
  const queue = `${b.maxActiveDownloads} בו-זמנית`;
  const interfaceValue = `${MODE_LABEL[a.mode]} · ${ACCENT_LABEL[a.accent]}`;
  const network = n.wifiOnly ? "Wi-Fi בלבד" : "כל רשת";
  const scheduling = scheduleSummary(schedule);
  const providers = `${searchPrefs.enabled.length} פועלים`;
  const auto = feedAutomationSummary(feedAuto);

  const downloadsValue = linkPrefs.downloadParts === 1 ? "חלק אחד" : `${linkPrefs.downloadParts} חלקים`;
  const alerts = permissionStatus?.notifications === 'granted' ? 'פעיל' : 'כבוי';

  const generalRows: RowSpec[] = [
    { icon: 'interface', title: "מראה", value: interfaceValue, route: 'interface' },
    { icon: 'assistant', title: "עוזר", value: assistant.enabled ? "ניסיוני · פועל" : "ניסיוני · כבוי", route: 'assistant' },
    { icon: 'browser', title: "דפדפן", value: browserPrefs.adBlock ? "חסימת פרסומות פועלת" : "חסימת פרסומות כבויה", route: 'browser' },
    { icon: 'bell', title: "התראות", value: alerts, route: 'notifications' },
    { icon: 'upload', title: "גיבוי ושחזור", value: "הגדרות והורדות", route: 'backup' },
  ];
  const findRows: RowSpec[] = [
    { icon: 'search', title: "מקורות חיפוש", value: providers, route: 'search-providers' },
    { icon: 'feeds', title: "הורדה אוטומטית", value: auto, route: 'feeds' },
    { icon: 'subtitles', title: "כתוביות", value: subtitles.enabled ? 'פעיל' : 'כבוי', route: 'subtitles' },
  ];
  const downloadsRow: RowSpec = { icon: 'arrow-down', title: "הוספה וסיום", value: downloadsValue, route: 'downloads' };
  const speedRow: RowSpec = { icon: 'bandwidth', title: "מהירות ושיתוף", value: `${limits} · ${queue}`, route: 'speed' };
  const videoSitesRow: RowSpec = {
    icon: 'file-video',
    title: "אתרי וידאו",
    value:
      browserPrefs.videoType === 'audio'
        ? `שמע · ${audioCopy.qualities[browserPrefs.audioQuality]} · ${audioCopy.formats[browserPrefs.audioFormat]}`
        : `Video · ${browserPrefs.streamQuality === 'ask' ? 'לשאול באיזו איכות' : `${browserPrefs.streamQuality}p`}`,
    route: 'video-sites',
  };
  const scheduleRow: RowSpec = { icon: 'schedule', title: "תזמון", value: scheduling, route: 'scheduling' };
  const watchRow: RowSpec = { icon: 'alarm', title: watchCopy.rowTitle, value: watchCopy.rowValue(watches.length), route: 'watch' };
  const networkRows: RowSpec[] = [
    { icon: 'network', title: "רשת", value: network, route: 'network' },
    { icon: 'power', title: "חשמל", value: power, route: 'power' },
  ];
  const tipsRow: RowSpec = { icon: 'card-text', title: tipsCopy.title, value: tipsCopy.rowValue, route: 'tips' };
  const appRows: RowSpec[] = [
    { icon: 'about', title: "אודות", value: APP_VERSION, route: 'about' },
    { icon: 'download', title: "עדכונים", value: updatePrefs.updateAutoCheck ? "בודק מדי יום" : "ידני", route: 'updates' },
  ];

  // "More below": a fade over the bottom edge until the end is near, and a pill that stays until the end has been reached once (or it is tapped).
  const scrollRef = useRef<ScrollViewInstance>(null);
  const metrics = useRef({ y: 0, viewport: 0, content: 0 });
  const [atEnd, setAtEnd] = useState(false);
  const [hintSeen, setHintSeen] = useState(getMoreHintSeen);
  const dismissHint = useCallback(() => {
    if (getMoreHintSeen()) return;
    markMoreHintSeen();
    setHintSeen(true);
  }, []);
  const refresh = useCallback(() => {
    const m = metrics.current;
    const end = m.viewport > 0 && m.content > 0 && nearEnd(m.y, m.viewport, m.content);
    setAtEnd((prev) => (prev === end ? prev : end));
    // Seen once the end has been reached by scrolling, not on the first nudge.
    if (end && m.y > 0) dismissHint();
  }, [dismissHint]);
  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      metrics.current.y = e.nativeEvent.contentOffset.y;
      refresh();
    },
    [refresh],
  );
  const scrollToY = useCallback((y: number, animated: boolean) => scrollRef.current?.scrollTo({ y, animated }), []);
  const scrollDown = useCallback(() => {
    const m = metrics.current;
    dismissHint();
    scrollRef.current?.scrollTo({ y: Math.min(m.y + m.viewport * 0.6, Math.max(0, m.content - m.viewport)), animated: true });
  }, [dismissHint]);

  return (
    <Screen title="הגדרות" edges={EDGES_NO_BOTTOM} contentStyle={styles.body}>
      <ScrollView
        ref={scrollRef}
        style={styles.body}
        onScroll={onScroll}
        scrollEventThrottle={32}
        keyboardShouldPersistTaps="handled"
        onLayout={(e) => {
          metrics.current.viewport = e.nativeEvent.layout.height;
          refresh();
        }}
        onContentSizeChange={(_, h) => {
          metrics.current.content = h;
          refresh();
        }}
      >
        <View ref={contentRef} collapsable={false} style={styles.content}>
        <SettingsFocusProvider target={focusTarget} contentRef={contentRef} scrollTo={scrollToY} onDone={clearFocus}>
        <SettingsSearchField query={query} onChangeQuery={setQuery} />
        {searching ? (
          <SettingsSearchResults query={query} />
        ) : (
          <>
            <NeedsAttention />
            <View style={styles.section}>
              <SectionHeader title="אפליקציה" />
              <Card>
                {appRows.map((r) => (
                  <SettingsRow key={r.route} {...r} />
                ))}
                <StatsRow />
                <SettingsRow {...tipsRow} />
              </Card>
            </View>
            <View style={styles.section}>
              <SectionHeader title="כללי" />
              <Card>
                {generalRows.map((r) => (
                  <SettingsRow key={r.route} {...r} />
                ))}
              </Card>
            </View>
            <View style={styles.section}>
              <SectionHeader title="איך למצוא דברים" />
              <Card>
                {findRows.map((r) => (
                  <SettingsRow key={r.route} {...r} />
                ))}
              </Card>
            </View>
            <View style={styles.section}>
              <SectionHeader title="העברות" />
              <Card>
                <SettingsRow {...downloadsRow} />
                <SettingsRow {...videoSitesRow} />
                <DebridRow />
                <SettingsRow {...speedRow} />
                <StorageRow />
                <SettingsRow {...scheduleRow} />
                <SettingsRow {...watchRow} />
              </Card>
            </View>
            <View style={styles.section}>
              <SectionHeader title="רשת וחשמל" />
              <Card>
                {networkRows.map((r) => (
                  <SettingsRow key={r.route} {...r} />
                ))}
              </Card>
            </View>
            <View style={styles.section}>
              <Card>
                <StopMaglevRow onPress={() => setStopOpen(true)} />
              </Card>
            </View>
          </>
        )}
        </SettingsFocusProvider>
        </View>
      </ScrollView>
      <StopMaglevDialog visible={stopOpen} onClose={() => setStopOpen(false)} />
      <BottomFade hidden={atEnd} />
      {!hintSeen && !atEnd ? <MoreBelowPill onPress={scrollDown} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxxl },
  section: { gap: spacing.sm },
});

export { ErrorBoundary } from '../../components/ErrorScreen';
