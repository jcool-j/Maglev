import React, { useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { ThemeColors, spacing, type } from '../../constants/theme';
import { PixelIcon, PixelIconName } from '../../components/PixelIcon';
import { Button, EDGES_NO_BOTTOM, Screen } from '../../components/ui';
import { AssistantChatView } from '../../components/assistant/AssistantChatView';
import type { ToolRunner } from '../../utils/assistant/runtime';
import { createAppToolRunner } from '../../utils/assistantApp/appToolRunner';
import { useAssistantChat } from '../../utils/assistantApp/useAssistantChat';
import { assistantPrefs, useAssistantPrefs } from '../../utils/prefs/assistantApp';

/** The usage notice: shown until accepted (Settings > Assistant can show it again). */
const NOTICE: { icon: PixelIconName; title: string; body: string }[] = [
  {
    icon: 'external',
    title: "מה נשלח",
    body: "ההודעות שלך, ושמות ה-torrents, הגדלים ותוצאות החיפוש שהעוזר רואה, נשלחים לספק ה-AI שבחרת. הקבצים שלך אף פעם לא עוזבים את הטלפון.",
  },
  {
    icon: 'shield',
    title: "המפתח שלך נשאר כאן",
    body: "מפתח ה-API שלך נשמר באחסון המאובטח של הטלפון הזה ונשלח רק לספק הזה.",
  },
  {
    icon: 'warning',
    title: "הוא יכול לטעות",
    body: "בדוק את השם, הגודל והמקור בכל כרטיס לפני שתאשר.",
  },
  {
    icon: 'check',
    title: "שום דבר לא קורה בלי הקשה שלך",
    body: "הוא רק מציע. הוספה, הסרה ושינוי של כל דבר דורשים שתלחץ \"אשר\".",
  },
  {
    icon: 'bandwidth',
    title: "ייתכן שהספק שלך יגבה תשלום",
    body: "כל הודעה משתמשת באסימונים בחשבון הספק שלך. Maglev מציג את הכמות, לא את העלות.",
  },
];

/** One runner for the app's lifetime: the chat controller is keyed by it, so the chat survives leaving the tab. */
let runner: ToolRunner | null = null;
const appRunner = () => (runner ??= createAppToolRunner());

export default function AssistantTab() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const prefs = useAssistantPrefs();
  const chat = useAssistantChat(appRunner());
  const openSettings = useCallback(() => router.push('/settings/assistant' as never), [router]);
  const chooseFiles = useCallback((source: string) => router.push({ pathname: '/add-torrent', params: { source } }), [router]);

  if (!prefs.warningAcceptedAt) {
    return (
      <Screen title="עוזר" edges={EDGES_NO_BOTTOM}>
        <ScrollView contentContainerStyle={styles.notice}>
          <Text style={styles.lead} accessibilityRole="header">לפני שמתחילים</Text>
          {NOTICE.map((n) => (
            <View key={n.title} style={styles.point}>
              <PixelIcon name={n.icon} size={20} color={colors.accentText} />
              <View style={styles.pointText}>
                <Text style={styles.pointTitle}>{n.title}</Text>
                <Text style={styles.pointBody}>{n.body}</Text>
              </View>
            </View>
          ))}
          <Text style={styles.legal}>הורד רק מה שיש לך זכות להוריד.</Text>
          <View style={styles.actions}>
            <Button label="אני מבין" fullWidth onPress={() => assistantPrefs.update({ warningAcceptedAt: Date.now() })} />
            <Button label="לא עכשיו" variant="ghost" fullWidth onPress={() => router.navigate('/')} />
          </View>
        </ScrollView>
      </Screen>
    );
  }

  return <AssistantChatView chat={chat} onOpenSettings={openSettings} onChooseFiles={chooseFiles} />;
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    notice: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxxl },
    lead: { ...type.heading, fontSize: type.size.xl, color: c.text },
    point: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
    pointText: { flex: 1, gap: spacing.xs },
    pointTitle: { ...type.bodyStrong, fontSize: type.size.lg, color: c.text },
    pointBody: { ...type.body, fontSize: type.size.md, color: c.textMuted, lineHeight: 19 },
    legal: { ...type.body, fontSize: type.size.sm, color: c.textMuted },
    actions: { gap: spacing.sm, marginTop: spacing.sm },
  });

export { ErrorBoundary } from '../../components/ErrorScreen';
