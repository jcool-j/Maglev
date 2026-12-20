import React from 'react';
import { Card } from './SettingsParts';
import { SliderSetting } from './SliderSetting';
import {
  DownloadParts,
  PART_CHOICES,
  STREAM_CHUNK_CHOICES,
  StreamChunks,
  useLinkDownloadPrefs,
} from '../../utils/prefs/linkDownloads';

/** Parts per download: links, video sites, the browser and playlists, and the video stream chunks that go with it. Rendered on Settings > Downloads. */
export function PartsSection() {
  const [prefs, update] = useLinkDownloadPrefs();
  return (
    <Card>
      <SliderSetting
        label="חלקים להורדה"
        caption="יותר חלקים יכולים להאיץ את ההורדה. אם השרת לא מאפשר כמה חלקים במקביל, Maglev משתמש בחלק אחד."
        stops={PART_CHOICES}
        value={prefs.downloadParts}
        format={String}
        onChange={(v) => update({ downloadParts: v as DownloadParts })}
      />
      <SliderSetting
        label="חלקי סטרים של וידאו בבת אחת"
        caption="יותר חלקים יכולים להאיץ את ההורדה בחיבור מהיר, אבל הם צורכים יותר זיכרון."
        stops={STREAM_CHUNK_CHOICES}
        value={prefs.streamChunks}
        format={String}
        onChange={(v) => update({ streamChunks: v as StreamChunks })}
      />
    </Card>
  );
}
