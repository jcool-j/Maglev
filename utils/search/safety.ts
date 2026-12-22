import type { MergedResult, SearchProvider } from './types';

const SOURCE_WARNINGS: Readonly<Record<string, string>> = {
  'Anyone can list files here and nobody checks them, so fake and harmful files turn up. Check the name and size before opening anything.':
    'כל אחד יכול להוסיף כאן קבצים בלי בדיקה, ולכן עלולים להופיע קבצים מזויפים או מזיקים. בדוק את שם הקובץ ואת הגודל שלו לפני שתפתח אותו.',
  'Some uploads are fake or carry malware. Check the comments and the file list before opening anything.':
    'חלק מהקבצים מזויפים או מכילים תוכנות זדוניות. בדוק את התגובות ואת רשימת הקבצים לפני הפתיחה.',
  'Many uploads are fake or carry malware. Check the comments and the file list before opening anything.':
    'קבצים רבים מזויפים או מכילים תוכנות זדוניות. בדוק את התגובות ואת רשימת הקבצים לפני הפתיחה.',
  'Many uploads are fake or carry malware. Check the file list before opening anything.':
    'קבצים רבים מזויפים או מכילים תוכנות זדוניות. בדוק את רשימת הקבצים לפני הפתיחה.',
  'Many fake or malware uploads. Check comments before downloading.':
    'קבצים רבים מזויפים או מכילים תוכנות זדוניות. בדוק את התגובות לפני ההורדה.',
};

/** Warnings in settings and confirmation share the same display filter. */
export function providerWarningText(reason: string): string {
  return Object.hasOwn(SOURCE_WARNINGS, reason) ? SOURCE_WARNINGS[reason] : 'ייתכן שהמקור מכיל קבצים מזויפים או מזיקים. בדוק את הקבצים לפני ההורדה.';
}

type NamedProvider = Pick<SearchProvider, 'name' | 'unsafeReason'>;

/**
 * Names of the sources behind a result when EVERY one of them is flagged unsafe, else null.
 * One clean source is enough to clear the warning, because it corroborates the same info hash.
 */
export function riskySources(
  result: Pick<MergedResult, 'sources'>,
  providers: ReadonlyMap<string, NamedProvider>,
  warnUnsafe = true,
): string[] | null {
  if (!warnUnsafe || result.sources.length === 0) return null;
  const names: string[] = [];
  for (const id of result.sources) {
    const p = providers.get(id);
    if (!p || !p.unsafeReason) return null;
    names.push(p.name);
  }
  return names;
}
