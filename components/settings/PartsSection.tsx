import React from 'react';
import { Card, ChipGroup } from './SettingsParts';
import {
  DownloadParts,
  PART_CHOICES,
  STREAM_CHUNK_CHOICES,
  StreamChunks,
  useLinkDownloadPrefs,
} from '../../utils/prefs/linkDownloads';

const OPTIONS: { value: DownloadParts; label: string }[] = PART_CHOICES.map((n) => ({ value: n, label: String(n) }));
const CHUNK_OPTIONS: { value: StreamChunks; label: string }[] = STREAM_CHUNK_CHOICES.map((n) => ({ value: n, label: String(n) }));

/** Parts per download: links, video sites, the browser and playlists, and the video stream chunks that go with it. Rendered on Settings > Downloads. */
export function PartsSection() {
  const [prefs, update] = useLinkDownloadPrefs();
  return (
    <Card>
      <ChipGroup
        label="חלקים להורדה"
        caption="יותר חלקים יכולים להיות מהירים יותר. חלק מהשרתים מסרבים להרבה בבת אחת, ואז Maglev משתמש באחד."
        options={OPTIONS}
        value={prefs.downloadParts}
        onChange={(v) => update({ downloadParts: v })}
        minChipWidth={44}
      />
      <ChipGroup
        label="חלקי סטרים של וידאו בבת אחת"
        caption="יותר יכול להיות מהיר יותר בחיבור מהיר. זה גם משתמש ביותר זיכרון."
        options={CHUNK_OPTIONS}
        value={prefs.streamChunks}
        onChange={(v) => update({ streamChunks: v })}
        minChipWidth={44}
      />
    </Card>
  );
}
