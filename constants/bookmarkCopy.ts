/** Copy for bookmarks and the browser start page. Kept apart from copy.ts so it lands without touching shared files. */
/** 4982 -> "4,982". Written out because Intl isn't something every phone's JS engine ships. */
function groupDigits(n: number): string {
  return String(Math.max(0, Math.floor(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export const bookmarkCopy = {
  section: "סימניות",
  sectionLabel: "סימניות",
  frequent: "אתרים תכופים",
  frequentLabel: "אתרים תכופים",
  recent: "אחרונים",
  recentLabel: "דפים אחרונים",
  seeAll: "הצג הכול",
  seeAllLabel: "הצג את כל ההיסטוריה",
  seeAllBookmarksLabel: "הצג את כל הסימניות",
  screenTitle: "סימניות",
  menuRow: "סימניות",
  searchPlaceholder: "חפש בסימניות",
  searchLabel: "חפש בסימניות",
  noResults: { title: "אין התאמות", body: "נסה מילה אחרת או חלק מכתובת." },
  moreLabel: (title: string | number) => `אפשרויות עבור ${title}`,
  empty: { title: "אין סימניות עדיין", body: "פתח דף, ואז בחר \"סימנייה\" בתפריט הדף." },
  savedIndicator: "בסימניות",
  tileHint: "פותח את הדף. לחיצה ארוכה לעוד.",
  menu: { openNewTab: "פתח בלשונית חדשה", moveToTop: "העבר לראש", rename: "שנה שם", remove: "הסר סימנייה" },
  sheet: {
    addTitle: "הוסף סימנייה",
    editTitle: "ערוך סימנייה",
    nameLabel: "שם",
    addressLabel: "כתובת",
    save: "שמור",
    cancel: "ביטול",
  },
  toggle: { add: "הוסף סימנייה", remove: "הסר סימנייה", addSubtitle: "שומר את הדף הזה בדף הפתיחה.", removeSubtitle: "נשמר בדף הפתיחה." },
  menuButtonLabel: "אפשרויות סימניות",
  transfer: {
    importRow: "ייבא סימניות",
    importSubtitle: "מקובץ HTML או מקובץ ZIP של Safari.",
    exportRow: "ייצא סימניות",
    exportSubtitle: "שמור אותן בקובץ HTML.",
    importLabel: "ייבא סימניות",
  },
  /** One line after an import or export. Plain counts, no jargon. */
  importResult: {
    notBookmarks: "הקובץ אינו קובץ סימניות. ייצא סימניות כ-HTML מהדפדפן השני.",
    empty: "אין סימניות בקובץ הזה.",
    unreadable: "Maglev לא הצליח לקרוא את הקובץ.",
    tooBig: "הקובץ גדול מדי לייבוא סימניות.",
    zipNoEntry: "אין קובץ סימניות ב-ZIP הזה. ייצא סימניות כ-HTML מהדפדפן השני.",
    zipUnreadable: "Maglev לא הצליח לפתוח את קובץ ה-ZIP.",
    importing: "מייבא סימניות…",
    undoGone: "הסימניות האלה כבר הוסרו.",
    pickAnother: "בחר קובץ אחר",
    full: (cap: number) => `אין מקום לעוד סימניות. Maglev שומר עד ${groupDigits(cap)}.`,
    allThere: (n: number) => (n === 1 ? "הסימנייה הזאת כבר הייתה שמורה." : `כל ${groupDigits(n)} הסימניות כבר היו שמורות.`),
    fileTooLong: (limit: number) => ` רק ${groupDigits(limit)} הקישורים הראשונים בקובץ נקראו.`,
    added: (added: number, duplicates: number, overCap: number, cap: number, fileLimit: number = 0) => {
      const head = added === 1 ? "נוספה סימנייה אחת." : `נוספו ${groupDigits(added)} סימניות.`;
      const dup = duplicates > 0 ? ` ${duplicates === 1 ? "אחת כבר הייתה שמורה" : `${groupDigits(duplicates)} כבר היו שמורות`}.` : '';
      const rest = overCap > 0 ? ` השאר לא נכנסו: Maglev שומר עד ${groupDigits(cap)}.` : '';
      return head + dup + rest + (fileLimit > 0 ? bookmarkCopy.importResult.fileTooLong(fileLimit) : '');
    },
  },
  exportResult: {
    saved: (count: number) => `נשמרו ${groupDigits(count)} ${count === 1 ? "סימנייה" : "סימניות"}.`,
    folder: "לא ניתן היה לשמור את הקובץ. בחר שוב את התיקייה.",
    downloadRoot: "Android לא מאפשר לאפליקציות לשמור ישירות בתיקיית Download. בחר או צור תיקייה בתוכה, למשל Download/Maglev.",
    picker: "לא ניתן היה לפתוח את בורר התיקיות.",
    pickFolder: "בחר תיקייה שוב",
  },
  notices: {
    added: "הסימנייה נוספה.",
    exists: "כבר בסימניות שלך.",
    full: "הסימניות מלאות. הסר אחת קודם.",
    invalid: "אפשר לשמור כסימנייה רק דפי אינטרנט.",
    removed: (title: string) => `הסימנייה ${title} הוסרה.`,
    undo: "בטל",
  },
} as const;
