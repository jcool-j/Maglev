// Words for the parts that update themselves with no app update: the video page reader and the ad block
// list. Only About and the licences name yt-dlp.

const readerErrorCopy = new Map<string, string>([
  ["The download didn't match its published checksum.", 'הקובץ שהורד לא עבר בדיקת תקינות.'],
  ['The test run was stopped before it finished. It tries again later.', 'הבדיקה נעצרה לפני שהסתיימה. Maglev ינסה שוב מאוחר יותר.'],
  ['A video was being read the whole time. It tries again later.', 'Maglev היה עסוק בקריאת סרטון. הוא ינסה שוב מאוחר יותר.'],
  ["Couldn't save the new copy.", 'לא ניתן היה לשמור את הגרסה החדשה.'],
]);

export const videoSitesCopy = {
  /** "Version 2026.11.23 · checked 2 h ago". */
  readerLine: (version: string | null, checked: string | null) =>
    `גרסה ${version ?? 'מובנית'} · ${checked ? `נבדק ${checked}` : 'עדיין לא נבדק'}`,
  /** Under the reader line while the copy that came with the app still runs. */
  builtIn: "עדיין הגרסה שהגיעה עם האפליקציה, שאתרים דוחים. היא מתעדכנת ב-Wi-Fi, או שאפשר להקיש \"בדוק עכשיו\".",
  results: {
    blocked: "הגדרות הרשת שלך חוסמות את ההורדה הזו כרגע.",
    rolledBack: "הגרסה החדשה לא פעלה במכשיר הזה, לכן Maglev שמר את הגרסה שעובדת. לחץ על ״בדוק עכשיו״ כדי לנסות שוב.",
    /** Under the rolled-back line: which kind of failure it was. The run's own text stays in the debug log. */
    rolledBackError: "הפעולה נעצרה בגלל שגיאה.",
    rolledBackTimeout: "הפעולה נמשכה זמן רב מדי.",
    failed: (why: string | null) => (why ? readerErrorCopy.get(why) : undefined) ?? "הבדיקה האחרונה לא הסתיימה. Maglev ינסה שוב מאוחר יותר.",
  },
  notices: {
    updated: (version: string | null) => `קורא הווידאו עודכן לגרסה ${version ?? 'האחרונה'}`,
    current: (version: string | null) => `קורא הווידאו מעודכן${version ? ` (${version})` : ''}`,
    rolledBack: "קורא הווידאו החדש לא עבד במכשיר הזה, ולכן Maglev השאיר את הגרסה שעובדת.",
    blocked: "הגדרות הרשת שלך חוסמות את ההורדה הזו כרגע.",
    failed: "לא ניתן היה לעדכן את קורא הווידאו. בדוק את החיבור.",
  },
  /** The add screen, after a read failed on the copy that came with the app. */
  add: {
    updateNow: "עדכן עכשיו",
    updateFailed: "לא ניתן היה לעדכן את תמיכת הווידאו. בדוק את החיבור ונסה שוב.",
  },
} as const;
