import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { useSettings } from '../../context/SettingsContext';
import { ListRow, Toggle } from '../../components/ui';
import { Card, SettingsPage } from '../../components/settings/SettingsParts';
import { NetworkRestartBanner, useNetworkStatus } from '../../components/settings/NetworkRestartBanner';
import { networkAdvancedCopy as advanced } from '../../constants/copy';

export default function NetworkSettings() {
  const { settings, updateSettings } = useSettings();
  const router = useRouter();
  const { restartPending, busy, restart } = useNetworkStatus();
  const n = settings.network;

  const set = (patch: Partial<typeof n>) => updateSettings((prev) => ({ network: { ...prev.network, ...patch } }));
  const sw = (label: string, value: boolean, onValueChange: (v: boolean) => void) => (
    <Toggle value={value} onValueChange={onValueChange} accessibilityLabel={label} />
  );

  return (
    <SettingsPage title="רשת">
      <Stack.Screen options={{ headerShown: false }} />
      <NetworkRestartBanner restartPending={restartPending} busy={busy} onRestart={() => void restart()} />

      <Card>
        <ListRow
          title="Wi-Fi בלבד"
          subtitle="השהה הורדות בנתונים סלולריים."
          accessory={sw('Wi-Fi בלבד', n.wifiOnly, (v) => set({ wifiOnly: v }))}
        />
        <ListRow
          title="שתף בנתונים סלולריים"
          subtitle="כבוי: torrents שהסתיימו מפסיקים להעלות עד שתהיה ב-Wi-Fi."
          accessory={sw("שיתוף בנתונים סלולריים", n.seedOnMobileData, (v) => set({ seedOnMobileData: v }))}
        />
        <ListRow
          title="הורד רק דרך VPN"
          subtitle="משהה כשלא מחובר VPN."
          accessory={sw("הורד רק דרך VPN", n.vpnOnly, (v) => set({ vpnOnly: v }))}
        />
      </Card>

      <Card>
        <ListRow
          title={advanced.rowTitle}
          subtitle={advanced.rowSubtitle}
          onPress={() => router.push('/settings/network-advanced' as never)}
        />
      </Card>
    </SettingsPage>
  );
}
