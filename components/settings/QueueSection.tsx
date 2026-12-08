import React, { useState } from 'react';
import type { PeerTimeoutMins, SeedingDurationLimit, SeedingRatioLimit } from 'maglev-engine';
import { useSettings } from '../../context/SettingsContext';
import { Card, ChipGroup, InputSheet, parseIntIn } from './SettingsParts';

const COUNTS = [1, 2, 3, 5, 10];
const RATIOS: { value: SeedingRatioLimit; label: string }[] = [
  { value: 0, label: 'Unlimited' },
  { value: 1.0, label: '×1' },
  { value: 1.5, label: '×1.5' },
  { value: 2.0, label: '×2' },
  { value: 3.0, label: '×3' },
];
const DURATIONS: { value: SeedingDurationLimit; label: string }[] = [
  { value: 0, label: 'Unlimited' },
  { value: 3600, label: '1 hour' },
  { value: 21600, label: '6 hours' },
  { value: 86400, label: '24 hours' },
];

const PEER_TIMEOUTS: { value: PeerTimeoutMins; label: string }[] = [
  { value: 10, label: '10 min' },
  { value: 30, label: '30 min' },
  { value: 60, label: '1 hour' },
  { value: 360, label: '6 hours' },
  { value: 0, label: 'Never' },
];

type Field = 'maxActiveDownloads' | 'maxActiveUploads';

/** Active downloads, sharing at once and seeding limits. Rendered on Settings > Speed and sharing. */
export function QueueSection() {
  const { settings, updateSettings } = useSettings();
  const b = settings.bandwidth;
  const [custom, setCustom] = useState<Field | null>(null);

  const set = (field: Field, n: number) =>
    updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, [field]: n } }));
  const options = (v: number) => [
    ...COUNTS.map((n) => ({ value: n, label: String(n) })),
    { value: -1, label: COUNTS.includes(v) ? 'Custom' : `Custom: ${v}` },
  ];
  const pickCount = (field: Field) => (n: number) => (n === -1 ? setCustom(field) : set(field, n));

  return (
    <>
      <Card>
        <ChipGroup
          label="הורדות פעילות"
          caption="torrents נוספים ממתינים בתור."
          options={options(b.maxActiveDownloads)}
          value={COUNTS.includes(b.maxActiveDownloads) ? b.maxActiveDownloads : -1}
          onChange={pickCount('maxActiveDownloads')}
        />
        <ChipGroup
          label="שיתוף בו-זמנית"
          options={options(b.maxActiveUploads)}
          value={COUNTS.includes(b.maxActiveUploads) ? b.maxActiveUploads : -1}
          onChange={pickCount('maxActiveUploads')}
        />
        <ChipGroup
          label="ויתור על torrent תקוע אחרי"
          caption={"הורדה שלא מוצאת אף אחד נעצרת ומפנה את מקומה. \"המשך לנסות\" מחזיר אותה."}
          options={PEER_TIMEOUTS}
          value={b.peerTimeoutMins}
          onChange={(v) => updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, peerTimeoutMins: v } }))}
        />
      </Card>
      <Card>
        <ChipGroup
          label="שתף עד שהעליתי N× מהגודל"
          caption="הפסק לשתף אחרי שהעלית כך וכך פעמים את הגודל. 1.0 פירושו עותק מלא אחד."
          options={RATIOS}
          value={b.seedingRatioLimit}
          onChange={(v) => updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, seedingRatioLimit: v } }))}
        />
        <ChipGroup
          label="שתף לכל היותר"
          caption="הפסק לשתף אחרי זמן זה."
          options={DURATIONS}
          value={b.seedingDurationLimitSeconds}
          onChange={(v) => updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, seedingDurationLimitSeconds: v } }))}
        />
      </Card>
      <InputSheet
        visible={custom !== null}
        title={custom === 'maxActiveUploads' ? 'Sharing at once' : 'Active downloads'}
        subtitle="הזן מספר מ-1 עד 50."
        initial={custom ? String(b[custom]) : ''}
        numeric
        validate={(raw) => (parseIntIn(raw, 1, 50) === null ? 'Enter a whole number from 1 to 50.' : null)}
        onClose={() => setCustom(null)}
        onSubmit={(raw) => {
          const n = parseIntIn(raw, 1, 50);
          if (custom && n !== null) set(custom, n);
          setCustom(null);
        }}
      />
    </>
  );
}
