import React from 'react';
import { Stack } from 'expo-router';
import { ListRow, Toggle } from '../../components/ui';
import { View } from 'react-native';
import { Card, Caption, SettingsPage } from '../../components/settings/SettingsParts';
import { spacing } from '../../constants/theme';
import { ExperimentalTag } from '../../components/ui';
import { assistantPrefs, useAssistantPrefs } from '../../utils/prefs/assistantApp';
import { ProviderSection } from '../../components/assistant/provider/ProviderSection';
import { SectionHeader } from '../../components/ui';

const fmt = (n: number) => n.toLocaleString();

export default function AssistantSettings() {
  const p = useAssistantPrefs();
  const used = p.tokensUsed.input + p.tokensUsed.output;
  return (
    <SettingsPage title="עוזר">
      <Stack.Screen options={{ headerShown: false }} />
      <Card>
        <ListRow
          title="עוזר"
          subtitle="מוסיף לשונית עוזר. כשהוא כבוי, הלשונית נעלמת ושום דבר לא נשלח לשום מקום."
          accessory={
            <Toggle
              value={p.enabled}
              onValueChange={(v) => assistantPrefs.update({ enabled: v })}
              accessibilityLabel="עוזר"
            />
          }
        />
        {used > 0 ? (
          <ListRow
            title="טוקנים שנוצלו"
            value={fmt(used)}
            subtitle={`${fmt(p.tokensUsed.input)} sent · ${fmt(p.tokensUsed.output)} received`}
          />
        ) : null}
        {p.warningAcceptedAt ? (
          <ListRow
            title="הצג שוב את הודעת השימוש"
            subtitle="תראה אותה בפעם הבאה שתפתח את לשונית העוזר."
            onPress={() => assistantPrefs.update({ warningAcceptedAt: null })}
          />
        ) : null}
      </Card>
      <View style={{ gap: spacing.sm }}>
        <ExperimentalTag />
        <Caption>ניסיוני. הוא עלול לטעות, ויכולות עשויות להשתנות.</Caption>
      </View>
      <SectionHeader title="ספק" />
      <ProviderSection />
    </SettingsPage>
  );
}
