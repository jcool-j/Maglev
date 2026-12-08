import React from 'react';
import { Stack } from 'expo-router';
import { BatteryCutoffThreshold } from 'maglev-engine';
import { useSettings } from '../../context/SettingsContext';
import { ListRow, Toggle } from '../../components/ui';
import { Card, ChipGroup, SettingsPage } from '../../components/settings/SettingsParts';

const CUTOFFS: { value: BatteryCutoffThreshold; label: string }[] = [
  { value: 0, label: "כבוי" },
  { value: 15, label: '15%' },
  { value: 20, label: '20%' },
  { value: 30, label: '30%' },
];

export default function PowerSettings() {
  const { settings, updateSettings } = useSettings();
  const p = settings.power;
  const set = (patch: Partial<typeof p>) => updateSettings((prev) => ({ power: { ...prev.power, ...patch } }));
  return (
    <SettingsPage title="חשמל">
      <Stack.Screen options={{ headerShown: false }} />
      <Card>
        <ListRow
          title="בטעינה בלבד"
          subtitle="הורד רק כשהטלפון מחובר לחשמל."
          accessory={<Toggle value={p.downloadOnlyWhileCharging} onValueChange={(v) => set({ downloadOnlyWhileCharging: v })} accessibilityLabel="בטעינה בלבד" />}
        />
      </Card>
      <Card>
        <ChipGroup
          label="השהה מתחת ל"
          caption="ההורדות מושהות כשהסוללה יורדת מתחת לרמה הזו."
          options={CUTOFFS}
          value={p.batteryCutoffThreshold}
          onChange={(v) => set({ batteryCutoffThreshold: v })}
        />
      </Card>
    </SettingsPage>
  );
}
