import React, { useState } from 'react';
import { SPEED_PRESET_MAP } from 'maglev-engine';
import { useSettings } from '../../context/SettingsContext';
import { ListRow } from '../ui';
import { Card, InputSheet, parseIntIn } from './SettingsParts';
import { SliderSetting } from './SliderSetting';
import { BYTES_PER_MB, SPEED_STOPS, formatMb, parseMb } from '../../utils/speedLimits';

/** Download and upload limits and connections per torrent. Rendered on Settings > Speed and sharing. */
export function SpeedSection() {
  const { settings, updateSettings, setSpeedPreset } = useSettings();
  const b = settings.bandwidth;
  const [conns, setConns] = useState(false);

  // A preset keeps its number in SPEED_PRESET_MAP; only Custom stores the bytes itself. Both keys keep their types,
  // so a saved value and a backup read the same as before.
  const toMb = (preset: keyof typeof SPEED_PRESET_MAP, customBps: number) => {
    const bps = preset === 'CUSTOM' ? customBps : SPEED_PRESET_MAP[preset];
    return bps > 0 ? bps / BYTES_PER_MB : Infinity;
  };
  const save = (dir: 'download' | 'upload') => (mb: number) =>
    mb === Infinity ? setSpeedPreset(dir, 'UNLIMITED') : setSpeedPreset(dir, 'CUSTOM', Math.round(mb * BYTES_PER_MB));
  const typing = (title: string) => ({
    title,
    subtitle: "הזן מהירות מ-0.1 עד 1000 MB/s. לביטול המגבלה, גרור את המחוון לקצה שמסומן ללא הגבלה.",
    unit: 'MB/s',
    decimal: true,
    toText: (mb: number) => (mb === Infinity ? '' : String(parseFloat(mb.toFixed(2)))),
    parse: parseMb,
    error: 'Enter a number from 0.1 to 1000.',
  });

  return (
    <>
      <Card>
        <SliderSetting
          label="מגבלת הורדה"
          stops={SPEED_STOPS}
          value={toMb(b.downloadPreset, b.downloadLimitBytesPerSec)}
          format={formatMb}
          exactPosition
          onChange={save('download')}
          typing={typing('Download limit')}
        />
        <SliderSetting
          label="מגבלת העלאה"
          stops={SPEED_STOPS}
          value={toMb(b.uploadPreset, b.uploadLimitBytesPerSec)}
          format={formatMb}
          exactPosition
          onChange={save('upload')}
          typing={typing('Upload limit')}
        />
      </Card>
      <Card>
        <ListRow title="חיבורים לכל torrent" value={String(b.maxConnectionsPerTorrent)} onPress={() => setConns(true)} />
      </Card>

      <InputSheet
        visible={conns}
        title="חיבורים לכל torrent"
        subtitle="הזן מספר מ-10 עד 500."
        initial={String(b.maxConnectionsPerTorrent)}
        numeric
        validate={(raw) => (parseIntIn(raw, 10, 500) === null ? 'Enter a whole number from 10 to 500.' : null)}
        onClose={() => setConns(false)}
        onSubmit={(raw) => {
          const n = parseIntIn(raw, 10, 500);
          if (n !== null) updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, maxConnectionsPerTorrent: n } }));
          setConns(false);
        }}
      />
    </>
  );
}
