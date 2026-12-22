// Words for the parts that update themselves with no app update: the video page reader and the ad block
// list. Only About and the licences name yt-dlp.

export const videoSitesCopy = {
  /** "Version 2026.11.23 · checked 2 h ago". */
  readerLine: (version: string | null, checked: string | null) =>
    `Version ${version ?? 'built in'} · ${checked ? `checked ${checked}` : 'עדיין לא נבדק'}`,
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
    updated: (version: string | null) => `Updated the video reader to ${version ?? 'the newest version'}`,
    current: (version: string | null) => `The video reader is up to date${version ? ` (${version})` : ''}`,
    rolledBack: "The newest video reader didn't run on this phone, so Maglev kept the one that works.",
    blocked: "הגדרות הרשת שלך חוסמות את ההורדה הזו כרגע.",
    failed: "Couldn't update the video reader. Check your connection.",
  },
  /** The add screen, after a read failed on the copy that came with the app. */
  add: {
    updateNow: "עדכן עכשיו",
    updateFailed: "לא ניתן היה לעדכן את תמיכת הווידאו. בדוק את החיבור ונסה שוב.",
  },
} as const;
