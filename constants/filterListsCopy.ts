/**
 * Copy for the browser's filter lists: Settings › Filter lists, and the list names the blocked page and notices use.
 * Kept apart from browserSettingsCopy.ts so its section keys (ads, privacy...) don't shadow the hub's.
 */
/** Settings › Browser › Blocking › Filter lists. One plain line per list; the names are the lists' own. */
export const filterListsCopy = {
  sections: { ads: "פרסומות", privacy: "פרטיות", security: "אבטחה", fixes: "תיקונים", hosts: 'Hosts' },
  lists: {
    easylist: { name: 'EasyList', line: "פרסומות ברוב האתרים." },
    'ubo-filters': { name: 'uBlock Origin filters', line: "עוד פרסומות וחלונות קופצים ש-EasyList מפספס." },
    easyprivacy: { name: 'EasyPrivacy', line: "מעקבים שעוקבים אחריך מאתר לאתר." },
    'ubo-privacy': { name: 'uBlock Origin privacy', line: "עוד מעקבים, ומעקב שמתווסף לקישורים." },
    'ubo-badware': { name: 'uBlock Origin badware', line: "אתרים הידועים בהונאות ובנוזקות." },
    'ubo-unbreak': { name: 'uBlock Origin unbreak', line: "מאפשר את מה שאתרים צריכים כדי לעבוד." },
    'ubo-quick-fixes': { name: 'uBlock Origin quick fixes', line: "תיקונים לאתרים שהרשימות האחרות שוברות, לרוב באותו יום." },
    'anti-adblock': { name: "רשימה להסרת אזהרות על חסימת פרסומות", line: 'Hides "turn off your ad blocker" warnings so sites let you read.' },
    'maglev-fixes': { name: 'Maglev fixes', line: "חלונות התחברות קופצים ובאנרים של \"פתח באפליקציה\" שרשימות אחרות מפספסות." },
    'hagezi-pro': { name: 'HaGeZi Pro: trackers and telemetry', line: "שרתי מעקב, טלמטריה ופרסומות שחוסמי DNS תופסים." },
    stevenblack: { name: 'StevenBlack hosts', line: "רשימה גדולה של כתובות פרסומות ונוזקות." },
  } as Record<string, { name: string; line: string }>,
  /** The groups of uBlock Origin's catalog, in its order after Maglev's own lists. */
  groups: {
    builtIn: "מובנה",
    ads: "פרסומות",
    privacy: "פרטיות",
    malware: "נוזקות",
    annoyances: "הפרעות",
    multipurpose: "רב-תכליתי",
    regions: "אזורים",
  },
  /** Regions: a closed row with the count; the codes under a list are its countries. */
  regions: {
    count: (n: number) => `${n} ${n === 1 ? 'רשימה' : 'רשימות'}`,
    on: (n: number) => `${n} פועלות`,
    show: "הצג",
    hide: "הסתר",
    codes: (codes: string[]) => codes.join(' · '),
  },
  /** An address added before 1.4, shown under Hosts by its host name. */
  customLine: "כתובת רשימה שהוספת.",
  notOnPhone: "לא בטלפון שלך עד שתפעיל אותה.",
  /** The line under the title. */
  status: {
    ready: (n: number, auto: boolean) =>
      `${n} ${n === 1 ? 'list' : 'lists'} on.${auto ? ' Updated daily on Wi-Fi.' : ''}`,
    applying: 'Applying changes',
    applyingBody: "A page you open now waits until it's done.",
    updating: (n: number) => `Checking ${n} ${n === 1 ? 'list' : 'lists'} for new versions`,
    updatingBody: 'Blocking keeps working meanwhile.',
    starting: 'Getting the lists ready.',
    /** No engine yet on a 2 GB phone: it comes into memory only with the browser. */
    loadsWithBrowser: 'The lists load when you first open the browser, to save memory.',
    /** A phone with no working WebView: there is no browser to block for. */
    noBrowser: "The browser can't open on this phone, so the lists aren't in use.",
  },
  /** A row's last line. */
  row: {
    updated: (when: string) => `עודכן ${when}`,
    downloading: "מוריד…",
    rules: (n: number) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} ${Math.round(n) === 1 ? 'כלל' : 'כללים'}`,
    couldntUpdate: "לא ניתן היה לעדכן",
    waiting: 'Not on your phone yet. Tap Update now to get it.',
    /** A first download that didn't work: the switch went back off (you tapped it) or stays on and tries again. */
    couldntDownload: "לא ניתן היה להוריד את הרשימה הזו. בדוק את החיבור ונסה שוב.",
    couldntDownloadRetry: "לא ניתן היה להוריד את הרשימה הזו עדיין. Maglev ינסה שוב עם העדכון הבא.",
    unusable: "לא ניתן היה להשתמש בקובץ שנשלח. הפעל אותה כדי לנסות שוב.",
    unusableRetry: "לא ניתן היה להשתמש בקובץ שנשלח. Maglev ינסה שוב עם העדכון הבא.",
    /** Downloaded, but your phone couldn't load it with the other lists on; the switch went back off. */
    couldntLoad: "Your phone couldn't load this list. Turn it on to try again.",
  },
  updateNow: "עדכן עכשיו",
  /** Under the button while a list that is on is waiting for its first download. */
  updateNowHint: "רשימות שממתינות מורדות גם.",
  updating: "מעדכן",
  /** Update now's result line. Not stored; the "Updated" times are the answer when a list went live. */
  upToDate: "מעודכן",
  refused: (names: string) => `לא נעשה שימוש בגרסה החדשה של ${names}. החסימה עדיין משתמשת בעותק שבטלפון שלך.`,
  failedTitle: (n: number) => `לא ניתן היה לעדכן ${n} ${n === 1 ? 'רשימה' : 'רשימות'}`,
  failedBody: (hosts: string) => `${hosts} לא ענה. החסימה עדיין משתמשת בעותקים שבטלפון שלך.`,
  failedBodyNoHost: "מארח רשימה לא ענה. החסימה עדיין משתמשת בעותקים שבטלפון שלך.",
  tryAgain: "נסה שוב",
  /** A rebuild after a switch failed or ran out of time: the switch went back. */
  couldntApply: (names: string) => `לא ניתן היה להחיל את השינוי הזה על ${names}.`,
  addList: "הוסף כתובת רשימה",
  addListSubtitle: "קישור לקובץ hosts.",
  addListInvalid: "השתמש בכתובת שמתחילה ב-https.",
  remove: (name: string) => `הסר את ${name}`,
  credit: "הרשימות מגיעות מהפרויקטים שיוצרים אותן: easylist.to, uBlock Origin ו-StevenBlack ב-GitHub.",
  /** Lists from uBlock Origin's catalog are not part of Maglev. */
  downloadedNote: "רשימה שאתה מפעיל מורדת לטלפון שלך מהכותבים שלה. רשימת הרשימות מגיעה מ-uBlock Origin, בגרסה בת יום או יותר.",
} as const;

/** The names of uBlock Origin's catalog lists (`ubo:<id>`), filled by utils/filters/catalogStore.ts. */
export const catalogNames = new Map<string, string>();

/** The plain name of a list id, for rows, notices and the blocked page. */
export function filterListName(id: string, url?: string | null): string {
  const known = filterListsCopy.lists[id];
  if (known) return known.name;
  const fromCatalog = catalogNames.get(id);
  if (fromCatalog) return fromCatalog.replace(/^(?:[a-z]{2,3}\s+)*[a-z]{2,3}:\s*/, '');
  if (url) {
    const m = /^https:\/\/([^/?#]+)/i.exec(url);
    if (m) return m[1];
  }
  return "רשימה שהוספת";
}
