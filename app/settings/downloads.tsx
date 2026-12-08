import React from 'react';
import { Stack } from 'expo-router';
import { useSettings } from '../../context/SettingsContext';
import { ListRow, SectionHeader, Toggle } from '../../components/ui';
import { Card, SettingsPage } from '../../components/settings/SettingsParts';
import { ClipboardSetting } from '../../components/settings/ClipboardSetting';
import { PartsSection } from '../../components/settings/PartsSection';
import { RetrySection } from '../../components/settings/RetrySection';
import { quickShareCopy } from '../../constants/copy';

export default function DownloadsSettings() {
  const { settings, updateSettings } = useSettings();
  const p = settings.power;
  const set = (patch: Partial<typeof p>) => updateSettings((prev) => ({ power: { ...prev.power, ...patch } }));
  return (
    <SettingsPage title="הוספה וסיום">
      <Stack.Screen options={{ headerShown: false }} />
      <SectionHeader title="הוספת הורדות" />
      <Card>
        <ListRow
          title={quickShareCopy.setting.title}
          subtitle={quickShareCopy.setting.subtitle}
          accessory={
            <Toggle
              value={settings.storage.addWithoutAsking}
              onValueChange={(v) => updateSettings((prev) => ({ storage: { ...prev.storage, addWithoutAsking: v } }))}
              accessibilityLabel={quickShareCopy.setting.title}
            />
          }
        />
        <ClipboardSetting />
      </Card>
      <SectionHeader title="הורדות מקישורים" />
      <PartsSection />
      <RetrySection />
      <SectionHeader title="כשההורדות מסתיימות" />
      <Card>
        <ListRow
          title="סגור בסיום"
          subtitle="צא מ-Maglev אחרי שההורדה האחרונה מסתיימת."
          accessory={<Toggle value={p.autoExitOnComplete} onValueChange={(v) => set({ autoExitOnComplete: v })} accessibilityLabel="סגור בסיום" />}
        />
        <ListRow
          title="המשך אחרי הפעלה מחדש"
          subtitle="המשך הורדות אחרי שהטלפון מופעל מחדש או ש-Maglev מתעדכן."
          accessory={<Toggle value={p.resumeAfterRestart} onValueChange={(v) => set({ resumeAfterRestart: v })} accessibilityLabel="המשך אחרי הפעלה מחדש" />}
        />
      </Card>
    </SettingsPage>
  );
}
