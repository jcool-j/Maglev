// Words for the parts that update themselves with no app update: the video page reader (yt-dlp) and the ad block
// list. Settings already names yt-dlp in its version line, so these may too; the add screen never does.

export const videoSitesCopy = {
  /** "yt-dlp 2026.11.23 · checked 2 h ago". */
  readerLine: (version: string | null, checked: string | null) =>
    `yt-dlp ${version ?? 'מובנה'} · ${checked ? `נבדק ${checked}` : 'עדיין לא נבדק'}`,
  /** Under the reader line while the copy that came with the app still runs. */
  builtIn: "עדיין הגרסה שהגיעה עם האפליקציה, שאתרים דוחים. היא מתעדכנת ב-Wi-Fi, או שאפשר להקיש \"בדוק עכשיו\".",
  results: {
    blocked: "הגדרות הרשת שלך חוסמות את ההורדה הזו כרגע.",
    rolledBack: "הגרסה החדשה לא פעלה במכשיר הזה, לכן Maglev שמר את הגרסה שעובדת. לחץ על ״בדוק עכשיו״ כדי לנסות שוב.",
    /** Under the rolled-back line: which kind of failure it was. The run's own text stays in the debug log. */
    rolledBackError: "הפעולה נעצרה בגלל שגיאה.",
    rolledBackTimeout: "הפעולה נמשכה זמן רב מדי.",
    failed: (why: string | null) => (why ? `הבדיקה האחרונה לא הסתיימה: ${why}` : "הבדיקה האחרונה לא הסתיימה. Maglev ינסה שוב מאוחר יותר."),
  },
  notices: {
    updated: (version: string | null) => `yt-dlp עודכן ל-${version ?? 'הגרסה החדשה ביותר'}`,
    current: (version: string | null) => `yt-dlp מעודכן${version ? ` (${version})` : ''}`,
    rolledBack: "yt-dlp החדש ביותר לא רץ בטלפון הזה, ולכן Maglev השאיר את זה שעובד.",
    blocked: "הגדרות הרשת שלך חוסמות את ההורדה הזו כרגע.",
    failed: "לא ניתן היה לעדכן את yt-dlp. בדוק את החיבור.",
  },
  /** The add screen, after a read failed on the copy that came with the app. */
  add: {
    updateNow: "עדכן עכשיו",
    updateFailed: "לא ניתן היה לעדכן את תמיכת הווידאו. בדוק את החיבור ונסה שוב.",
  },
} as const;
