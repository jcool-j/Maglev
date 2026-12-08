import React from 'react';
import { Stack } from 'expo-router';
import { SectionHeader } from '../../components/ui';
import { SettingsPage } from '../../components/settings/SettingsParts';
import { SpeedSection } from '../../components/settings/SpeedSection';
import { QueueSection } from '../../components/settings/QueueSection';
import { BoostCard } from '../../components/settings/BoostCard';
import { networkCopy } from '../../constants/copy';

export default function SpeedSettings() {
  return (
    <SettingsPage title="מהירות ושיתוף">
      <Stack.Screen options={{ headerShown: false }} />
      <SectionHeader title="מהירות" />
      <SpeedSection />
      <SectionHeader title={networkCopy.boost.header} />
      <BoostCard />
      <SectionHeader title="תור" />
      <QueueSection />
    </SettingsPage>
  );
}
