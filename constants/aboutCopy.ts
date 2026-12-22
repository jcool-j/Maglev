import { REPO_URL } from '../components/settings/StarTicket';

export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

export const SPONSORS_URL = 'https://github.com/sponsors/Kaos599';
export const KOFI_URL = 'https://ko-fi.com/kaos599';
export const REDDIT_URL = 'https://www.reddit.com/r/MaglevDownloader/';
export const UPI_ID = 'dayal.28@superyes';

export const aboutExtrasCopy = {
  tagline: "מוריד כמעט כל קישור: סרטונים, קבצים, קישורי magnet ו-torrents.",
  licence: { title: "רישיון קוד פתוח", value: 'GPL-3.0', hint: "פותח את דף הרישיון" },
  website: { title: "אתר", hint: "פותח את האתר של Maglev בדפדפן" },
  privacy: { title: "מדיניות פרטיות", hint: "פותח את מדיניות הפרטיות בדפדפן" },
  reddit: { title: "קהילת Reddit", subtitle: 'r/MaglevDownloader', hint: "פותח את קהילת Maglev ב-Reddit" },
  sections: { help: "עזרה", community: "קהילה", legal: "מידע משפטי" },
  help: {
    title: "עזרה ומדריכים",
    subtitle: 'The user guide, every setting and error messages',
    hint: 'Opens the Maglev docs in your browser',
  },
  releaseNotes: "הערות מהדורה",
  openFailed: "לא ניתן היה לפתוח את הקישור. נסה שוב בדפדפן.",
  releaseNotesFor: (version: string) => `הערות מהדורה עבור ${version}`,
  licences: {
    title: "רישיונות",
    intro: "Maglev הוא תוכנה חופשית תחת רישיון GNU General Public License v3.0.",
    read: "קרא את הרישיון",
    readHint: "פותח את נוסח הרישיון ב-GitHub",
    builtWith: "נבנה עם",
    rowHint: "פותח את דף הפרויקט",
  },
  debugLog: {
    title: "ייצא יומן debug",
    subtitle: "לדיווחי באגים",
    dialogTitle: "לשתף את יומן ה-debug?",
    dialogBody: "היומן עשוי לכלול שמות קבצים וכתובות אתרים. שלח אותו רק למי שאתה סומך עליו.",
    share: "שתף",
    cancel: "ביטול",
    failed: "לא ניתן היה ליצור את יומן ה-debug.",
  },
  notes: {
    title: "מה חדש",
    noneTitle: 'No release notes',
    none: "אין הערות לגרסה הזו.",
  },
  support: {
    // The row on the About list.
    row: { title: "תמוך ב-Maglev", subtitle: "עזור לשמור אותו חינמי וללא פרסומות", hint: "פותח את דרכי התמיכה ב-Maglev" },
    sheetTitle: "תמוך ב-Maglev",
    intro:
      "Maglev חינמי וקוד פתוח, בלי פרסומות ובלי גרסה בתשלום. התמיכה משלמת על הזמן שמושקע בתיקון באגים, בדיקות בטלפונים אמיתיים ובניית מה שאנשים מבקשים.",
    sponsors: {
      title: 'GitHub Sponsors',
      subtitle: "חודשי או חד-פעמי",
      hint: "פותח את GitHub Sponsors",
      linkCopied: "לא ניתן היה לפתוח את הקישור. הקישור הועתק.",
      linkFailed: (url: string) => `לא ניתן היה לפתוח את הקישור. ${url}`,
    },
    kofi: {
      title: 'Ko-fi',
      subtitle: "תרומות חד-פעמיות",
      hint: "פותח את Ko-fi",
      linkCopied: "לא ניתן היה לפתוח את הקישור. הקישור הועתק.",
      linkFailed: (url: string) => `לא ניתן היה לפתוח את הקישור. ${url}`,
    },
    upi: {
      title: 'UPI',
      subtitle: "סרוק את הקוד או העתק את ה-ID",
      hint: "מציג את קוד ה-UPI והמזהה",
      back: "חזרה",
      backHint: "חוזר לאפשרויות התמיכה",
      copied: "ה-ID הועתק",
      copyFailed: `מזהה UPI: ${UPI_ID}`,
      qrLabel: `קוד QR של UPI עבור ${UPI_ID}`,
      copy: "העתק ID",
      note: "סרוק את הקוד או העתק את ה-ID לאפליקציית התשלומים.",
    },
    ticket: {
      top: "חינם · בלי פרסומות · קוד פתוח",
      title: "נהנה מ-Maglev? תמוך בו",
      body: "GitHub Sponsors, Ko-fi או UPI. כל תרומה עוזרת לו להמשיך.",
      stub: "טיפ",
      label: "נהנה מ-Maglev? תמוך בו",
      hint: "פותח את אפשרויות התמיכה",
    },
  },
  carousel: {
    region: "מבצעים, 2 פריטים",
    slide: (n: number, total: number, name: string) => `${n} מתוך ${total}: ${name}`,
    starName: "תן ל-Maglev כוכב ב-GitHub",
    supportName: "תמוך ב-Maglev",
    show: (n: number, total: number, name: string) => `Ticket ${n} of ${total}: ${name}`,
  },
} as const;

