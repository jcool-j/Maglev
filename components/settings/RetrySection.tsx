import React from 'react';
import { AUTO_RETRY_DELAYS, AUTO_RETRY_MAX_MIN, isAutoRetryDelay } from 'maglev-engine';
import { useSettings } from '../../context/SettingsContext';
import { ListRow, Toggle } from '../ui';
import { Caption, Card, parseIntIn } from './SettingsParts';
import { SliderSetting } from './SliderSetting';

const retryCopy = {
  title: "נסה שוב הורדות שנכשלו",
  keepTitle: "נסה שוב ללא הגבלה",
  keepSubtitle: 'Off: stops after 3 tries.',
  caption: 'חל רק על הורדות שנכשלו בגלל בעיית חיבור או עומס בשרת.',
  custom: 'Custom',
  typeSubtitle: 'זמן ההמתנה לניסיון נוסף: 1 עד 1440 דקות (יום אחד). 0 מכבה את האפשרות.',
  typeError: 'יש לבחור 1 עד 1440 דקות, או 0 כדי לכבות.',
} as const;

/** The slider's stops: 0 is Off, the rest are minutes to wait. A typed wait that is not a stop keeps its exact value. */
const STOPS: readonly number[] = [0, ...AUTO_RETRY_DELAYS];

/** "Off", "5 min", "1 h", "90 min": whole hours read as hours, everything else as minutes. */
export const retryWaitText = (min: number): string => {
  if (min === 0) return 'Off';
  if (min % 60 === 0) return `${min / 60} h`;
  return `${min} דק׳`;
};

/**
 * Wait before a failed link download tries again by itself: Off, a stop on the slider, or any whole number of minutes
 * typed as Custom. Stored as `autoRetry` (off or after) plus `autoRetryDelayMin`; the older four-stop values (1, 5, 15,
 * 60) are stops here, so nothing is converted. Read in Kotlin (WorkManager). Rendered on Settings > Downloads.
 */
export function RetrySection() {
  const { settings, updateSettings } = useSettings();
  const b = settings.bandwidth;
  const value = b.autoRetry === 'off' ? 0 : b.autoRetryDelayMin;

  const pick = (n: number) => {
    if (n === 0) {
      updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, autoRetry: 'off' } }));
      return;
    }
    if (!isAutoRetryDelay(n)) return;
    updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, autoRetry: 'after', autoRetryDelayMin: n } }));
  };

  return (
    <>
      <Card>
        <SliderSetting
          label={retryCopy.title}
          stops={STOPS}
          value={value}
          format={retryWaitText}
          onChange={pick}
          customLabel={retryCopy.custom}
          exactPosition
          typing={{
            title: retryCopy.title,
            subtitle: retryCopy.typeSubtitle,
            unit: 'min',
            toText: String,
            parse: (raw) => parseIntIn(raw, 0, AUTO_RETRY_MAX_MIN),
            error: retryCopy.typeError,
          }}
        />
        {b.autoRetry === 'off' ? null : (
          <ListRow
            title={retryCopy.keepTitle}
            subtitle={retryCopy.keepSubtitle}
            accessory={
              <Toggle
                value={b.autoRetryAlways}
                onValueChange={(v) => updateSettings((prev) => ({ bandwidth: { ...prev.bandwidth, autoRetryAlways: v } }))}
                accessibilityLabel={retryCopy.keepTitle}
              />
            }
          />
        )}
      </Card>
      <Caption>{retryCopy.caption}</Caption>
    </>
  );
}
