/**
 * Launcher icons the user can pick (Settings > Appearance > App icon). Pure data, no imports, so node tests
 * can load it. The same ids, in the same order, live in scripts/build-app-icons.py, plugins/withAppIcons.js,
 * AppIconManager.kt and assets/app-icons/previews.ts; scripts/test-app-icons.js fails when they drift.
 */
export type AppIconGroup = 'train' | 'm' | 'extra';

export interface AppIconInfo {
  id: string;
  name: string;
  group: AppIconGroup;
}

export const DEFAULT_APP_ICON = 'teal';

export const APP_ICONS: readonly AppIconInfo[] = [
  { id: 'teal', name: 'טורקיז כהה', group: 'train' },
  { id: 'all-dark', name: 'כהה לגמרי', group: 'train' },
  { id: 'lime', name: 'ירוק ליים', group: 'train' },
  { id: 'cyan', name: 'טורקיז', group: 'train' },
  { id: 'mono', name: 'חד-גוני', group: 'train' },
  { id: 'mono-black', name: 'חד-גוני שחור', group: 'train' },
  { id: 'mono-white', name: 'חד-גוני לבן', group: 'train' },
  { id: 'mono-gray', name: 'חד-גוני אפור', group: 'train' },
  { id: 'm-keycap-teal', name: 'מקש M בטורקיז כהה', group: 'm' },
  { id: 'm-keycap-lime', name: 'מקש M בירוק ליים', group: 'm' },
  { id: 'm-keycap-light', name: 'מקש M בהיר', group: 'm' },
  { id: 'm-keycap-mono', name: 'מקש M חד-גוני', group: 'm' },
  { id: 'm-keycap-cyan', name: 'מקש M בטורקיז', group: 'm' },
  { id: 'm-bare-lime', name: 'M בירוק ליים', group: 'm' },
  { id: 'm-bare-teal', name: 'M בטורקיז כהה', group: 'm' },
  { id: 'm-bare-mono', name: 'M חד-גוני', group: 'm' },
  { id: 'nose', name: 'חרטום', group: 'extra' },
  { id: 'dash', name: 'Dash', group: 'extra' },
  { id: 'crt', name: 'CRT', group: 'extra' },
  { id: 'amber', name: 'ענבר', group: 'extra' },
];
