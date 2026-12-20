import type { PixelIconName } from '../components/PixelIcon';

/**
 * New-feature highlight after an update. Only versions with a headline
 * feature have an entry. Keys are "major.minor".
 */
export interface Highlight {
  title: string;
  body: string;
  icon: PixelIconName;
  /** Where the primary button goes. */
  tryRoute: string;
  tryLabel: string;
  /** Shows the Experimental tag under the title. */
  experimental?: boolean;
  /** One muted line after the body text. */
  note?: string;
  /**
   * Short lines under the body, one per headline change, for a release with more than one. Each line is a few words:
   * the card names the changes, and the release notes explain them.
   */
  points?: readonly string[];
  /** Replaces "All release notes" on the third button, for a release whose notes hold much more than the card. */
  notesLabel?: string;
}

export const HIGHLIGHTS: Record<string, Highlight> = {
  '0.30': {
    title: "כתוביות",
    body: "מצא ושמור כתוביות לסרטונים שהורדת, ממקורות חינמיים. לא צריך חשבון.",
    icon: 'subtitles',
    tryRoute: '/settings/subtitles',
    tryLabel: 'הגדר כתוביות',
  },
  '1.0': {
    title: "הורד כמעט כל קישור",
    body: 'שתף או הדבק קישור מ-YouTube, מ-X או מ-Instagram ובחר איכות. קבצים, קישורי magnet ו-torrents עובדים כמו קודם.',
    icon: 'link',
    tryRoute: '/add-torrent',
    tryLabel: 'נסה קישור',
    experimental: true,
    note: 'קישורי וידאו הם תכונה חדשה, וייתכן שחלק מהאתרים לא יעבדו. אפשר לדווח על באג דרך הגדרות ← אודות.',
  },
  '1.3': {
    title: 'עדכון גדול',
    body: 'הרחבנו את אפשרויות הורדת הווידאו והוספנו עוד כמה יכולות:',
    icon: 'play',
    tryRoute: '/add-torrent',
    tryLabel: 'נסה קישור',
    experimental: true,
    points: [
      'שתף והורד סרטון בלי לצאת מהאפליקציה',
      'שמור שמע באיכות המקור או בפורמט Opus, M4A או MP3',
      'הורד רשימות השמעה וסרטונים מכמעט כל אתר',
      'התחבר לחשבון כדי להוריד סרטונים שדורשים כניסה',
      'החלף קישור בהורדה שנתקעה',
      'מיין הורדות חדשות לתיקיות לפי סוג',
    ],
    note: 'יש גם שיפורים ותיקונים קטנים. הכול מופיע בהערות המהדורה.',
    notesLabel: 'כל מה שחדש',
  },
  '1.4': {
    title: 'חוסם פרסומות חדש ו-debrid',
    body: "הדפדפן של Maglev חוסם פרסומות, ואפשר להוריד torrents דרך TorBox:",
    icon: 'shield',
    tryRoute: '/settings/browser-blocklists',
    tryLabel: 'הצג רשימות סינון',
    experimental: true,
    points: [
      "משתמש במנוע החסימה של Brave וברשימות של uBlock Origin",
      'מסתיר שטחי פרסום ריקים ומשפר תאימות באתרים שמתנגדים לחסימה',
      'הורד torrents דרך TorBox, שירות debrid',
      'תמונה לכל סרטון ברשימת השמעה',
      'עוד עצות תחת הגדרות ← עצות',
    ],
    note: "התמיכה ב-debrid ניסיונית ודורשת מנוי בתשלום לשירות. חשבונות TorBox Free לא עובדים דרך אפליקציות. הפעל תחת הגדרות ← שירותי debrid.",
    notesLabel: 'כל מה שחדש',
  },
  '1.5': {
    title: 'מצב האצה: Wi-Fi ונתונים סלולריים יחד',
    body: 'הורדות של קישורים וסרטונים יכולות להשתמש בשני החיבורים במקביל ולסיים מהר יותר. אפשר לקבוע מגבלת נתונים סלולריים יומית או חודשית.',
    icon: 'bandwidth',
    tryRoute: '/settings/speed',
    tryLabel: 'הפעל מצב האצה',
    note: 'יש עוד חידושים. כולם מופיעים בהערות המהדורה.',
    notesLabel: 'כל מה שחדש',
  },
};
