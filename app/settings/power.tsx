import React from 'react';
import { Stack } from 'expo-router';
import { useSettings } from '../../context/SettingsContext';
import { ListRow, Toggle } from '../../components/ui';
import { Card, SettingsPage, parseIntIn } from '../../components/settings/SettingsParts';
import { SliderSetting } from '../../components/settings/SliderSetting';

// Every 5%; a typed value can be any whole percent and the thumb rests on the nearest stop.
const CUTOFF_STOPS = Array.from({ length: 21 }, (_, i) => i * 5);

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
        <SliderSetting
          label="השהה מתחת ל"
          caption="Downloads pause when the battery drops under this level."
          stops={CUTOFF_STOPS}
          value={p.batteryCutoffThreshold}
          format={(v) => (v === 0 ? 'Off' : `${v}%`)}
          onChange={(v) => set({ batteryCutoffThreshold: v })}
          typing={{
            title: "השהה מתחת ל",
            subtitle: "הזן רמת סוללה מ-0 עד 100. הערך 0 מכבה את ההגבלה.",
            unit: '%',
            toText: String,
            parse: (raw) => parseIntIn(raw, 0, 100),
            error: 'Enter a whole number from 0 to 100.',
          }}
        />
      </Card>
    </SettingsPage>
  );
}
