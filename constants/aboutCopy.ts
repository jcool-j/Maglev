import { REPO_URL } from '../components/settings/StarTicket';

export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

export const SPONSORS_URL = 'https://github.com/sponsors/Kaos599';
export const KOFI_URL = 'https://ko-fi.com/kaos599';
export const REDDIT_URL = 'https://www.reddit.com/r/MaglevDownloader/';
export const UPI_ID = 'dayal.28@superyes';
// The UPI ID stays literal: its @ must not be escaped. Name and note are escaped. No amount, so the payer chooses it.
export const UPI_URL = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent('Maglev')}&tn=${encodeURIComponent('Maglev tip')}&cu=INR`;

export const aboutExtrasCopy = {
  tagline: "מוריד כמעט כל קישור: סרטונים, קבצים, קישורי magnet ו-torrents.",
  licence: { title: "רישיון קוד פתוח", value: 'GPL-3.0', hint: "פותח את דף הרישיון" },
  reddit: { title: "קהילת Reddit", subtitle: 'r/MaglevDownloader', hint: "פותח את קהילת Maglev ב-Reddit" },
  releaseNotes: "הערות מהדורה",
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
    none: "אין הערות לגרסה הזו.",
  },
  support: {
    // The row on the About list.
    row: { title: "תמוך ב-Maglev", subtitle: "עזור לשמור אותו חינמי וללא פרסומות", hint: "פותח את דרכי התמיכה ב-Maglev" },
    sheetTitle: "תמוך ב-Maglev",
    intro:
      "Maglev חינמי וקוד פתוח, בלי פרסומות ובלי גרסה בתשלום. התמיכה משלמת על הזמן שמושקע בתיקון באגים, בדיקות בטלפונים אמיתיים ובניית מה שאנשים מבקשים.",
    sponsors: {
      title: "GitHub Sponsors",
      subtitle: "חודשי או חד-פעמי",
      hint: "פותח את GitHub Sponsors",
      linkCopied: "לא ניתן היה לפתוח את הקישור. הקישור הועתק.",
      linkFailed: (url: string) => `לא ניתן היה לפתוח את הקישור. ${url}`,
    },
    kofi: {
      title: "Ko-fi",
      subtitle: "תרומות חד-פעמיות",
      hint: "פותח את Ko-fi",
      linkCopied: "לא ניתן היה לפתוח את הקישור. הקישור הועתק.",
      linkFailed: (url: string) => `לא ניתן היה לפתוח את הקישור. ${url}`,
    },
    upi: {
      title: "UPI",
      subtitle: "סרוק את הקוד או פתח את אפליקציית UPI",
      hint: "מציג את קוד ה-UPI והמזהה",
      back: "חזרה",
      backHint: "חוזר לאפשרויות התמיכה",
      noApp: "לא נמצאה אפליקציית UPI. מזהה ה-UPI הועתק.",
      noAppNoCopy: `לא נמצאה אפליקציית UPI. מזהה UPI: ${UPI_ID}`,
      copied: "מזהה ה-UPI הועתק",
      copyFailed: `מזהה UPI: ${UPI_ID}`,
      qrLabel: `קוד QR של UPI עבור ${UPI_ID}`,
      copy: "העתק מזהה UPI",
      open: "פתח אפליקציית UPI",
      note: "אם אפליקציית ה-UPI שלך לא משלמת מקישור, העתק את המזהה או סרוק את קוד ה-QR.",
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
    indicator: (n: number, total: number) => `מבצעים, כרטיס ${n} מתוך ${total}`,
    position: (n: number, total: number) => `${n} מתוך ${total}`,
  },
} as const;

