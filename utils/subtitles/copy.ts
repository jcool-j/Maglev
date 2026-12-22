/**
 * Hebrew subtitle copy, in one place. Each error has one sentence and
 * one action. Pure.
 */
import { hebrewLanguageName as languageName } from './languageDisplay.ts';
import type { SubtitleErrorCode } from './payload.ts';

export interface ErrorCopy {
  message: string;
  action: string;
}

export const SETTINGS_TITLE = 'כתוביות';
export const SETTINGS_SWITCH_SUBTITLE = "הצג \"מצא כתוביות\" בסרטונים";
export const HEARING_OPTIONS = { both: "הצג את שניהם", prefer: 'העדף', avoid: 'הימנע' } as const;
export const PRIVACY_LINE =
  "חיפוש כתוביות שולח למקור את שם קובץ הווידאו ומזהה קצר של הקובץ המדויק. המקור יכול לדעת במה אתה צופה. שום דבר לא נשלח עד שתקיש \"מצא כתוביות\".";
export const TURNED_OFF_BY_MAGLEV = "כובה על ידי Maglev";

export const FIND_SUBTITLES = "מצא כתוביות…";
// Shown while a video has no bytes on disk yet. Find subtitles turns on once any of the file is saved.
export const FILE_NOT_STARTED = "כשהקובץ הזה יתחיל";
export const SHEET_TITLE = 'כתוביות';
// The Download bar. It names the language of the tab once a row is chosen.
export const downloadButton = (language: string): string => `הורד כתובית בשפה ${language}`;
/** The Download bar's label while sources are still being asked and nothing is chosen. */
export const DOWNLOAD_WAIT = 'הורד';
/** The Download bar's label once every source has answered and nothing is chosen. */
export const DOWNLOAD_PICK = "בחר כתובית";
// The "Searching for" row: the name the search uses. The pencil turns on the edit mode.
export const SEARCHING_FOR_LABEL = "מחפש";
export const CHANGE_NAME_LABEL = "שנה את השם לחיפוש";
// The edit mode.
export const SEARCH_FOR_LABEL = "חפש";
export const USE_FILE_NAME = "השתמש בשם הקובץ במקום";
export const TYPE_A_TITLE = "הקלד כותרת";
export const SEARCH_BUTTON = 'חפש';
export const CANCEL_EDIT_BUTTON = 'ביטול';
export const CLEAR_NAME_LABEL = "נקה את השם";
/** The one status line under the chips while sources are still being asked. */
export const searchingSources = (asked: number, total: number): string => `מחפש\u2026 ${asked} מתוך ${total} ${total === 1 ? 'מקור' : 'מקורות'}`;
const sourcesWord = (n: number): string => `${n} ${n === 1 ? 'מקור' : 'מקורות'}`;
const noAnswerTail = (n: number): string => (n > 0 ? ` \u00B7 ${n} לא ענו` : '');
/** The one line under the rows once every source has answered. The last part is left out when every source answered. */
export const searchEndLine = (total: number, found: number, noAnswer: number): string => `${sourcesWord(total)} \u00B7 ${found} נמצאו${noAnswerTail(noAnswer)}`;
// Notes under the results. An unfinished file has no fingerprint, so it is matched by name only.
export const NOTE_MATCHED_BY_NAME = "הותאם לפי שם. התאמה מדויקת תעבוד כשהקובץ יסתיים.";
export const NOTE_MATCHED_BY_TYPED = "הותאם לפי השם שהקלדת.";
/** Row tags: a fingerprint match, and a release-name match without one (shown quieter, in the normal row colour). */
export const FITS_THIS_FILE = "מתאים לקובץ הזה";
export const PROBABLY_FITS = "כנראה מתאים";
/** The line above the rows when none of them is for this exact release. The second sentence is the warning. */
export const NOT_THIS_RELEASE = "אף אחת מהן לא מיועדת לגרסה המדויקת הזו.";
export const TIMING_MAY_BE_OFF = "ייתכן שהתזמון לא מדויק.";
/** The heading when a tab has nothing. */
export const noSubtitlesFound = (language: string): string => `לא נמצאו כתוביות בשפה ${languageName(language)}`;
/** The detail line under it: what was searched and how many sources were asked. */
export const noResultsDetail = (name: string, total: number, noAnswer: number): string => `עבור "${name}" \u00B7 ${sourcesWord(total)}${noAnswerTail(noAnswer)}`;
/** The action that opens the sources screen, when some sources are off. */
export const turnOnMoreSources = (k: number): string => k === 1 ? "הפעל עוד מקור אחד" : `הפעל עוד ${k} מקורות`;
export const OTHER_LANGUAGE_TAB = 'שפה אחרת…';
export const HEARING_IMPAIRED_TAG = "לכבדי שמיעה";

export const NAME_TAKEN_TITLE = "כבר קיימת כתובית בשם הזה.";
export const NAME_TAKEN_ACTIONS = { replace: 'החלף', keepBoth: "שמור את שתיהן", cancel: 'ביטול' } as const;
export const KEEP_BOTH_NOTE = "ייתכן שנגנים לא יטענו את השנייה אוטומטית.";

/** Copies .2 to .9 all exist. */
export const COPIES_FULL_TITLE = "כבר יש 9 עותקים. החלף אחד או בטל.";
/** Every row of this language already failed. */
export const NO_OTHER_ROWS = "אין כתוביות אחרות לנסות בשפה הזו.";
/** SAF (file picker) folders. Shown on the menu row and in Settings > Subtitles. */
export const SAF_UNAVAILABLE = "עדיין לא זמין לתיקיות שנבחרו עם בורר הקבצים";

export const NOTICE_CONTINUE = 'המשך';
export const NOTICE_NOT_NOW = "לא עכשיו";

/** Shown instead of "No English subtitles found." when a subtitle in that language already sits next to the video. */
export function alreadyHasCopy(language: string): string {
  return `לסרטון הזה כבר יש כתוביות בשפה ${languageName(language)}.`;
}

/** One-time notice before the first lookup. `names` are the sources that are on. */
export function privacyNotice(names: readonly string[]): string {
  return `Finding subtitles sends this video's file name and a short code that identifies the exact file to the sources you have on (${names.join(', ')}). They can see what you're watching.`;
}

const AMBIGUOUS_PACK = "בקובץ הזה יש כתוביות לכמה פרקים ו-Maglev לא יכול לדעת איזה מהם שלך.";
const UNREADABLE_TEXT = "Maglev לא יכול לקרוא את הטקסט של הכתובית הזו.";
const UNSUPPORTED_FILE = "סוג הקובץ של הכתובית הזו אינו נתמך.";

/** "1 video", "2 videos": the noun takes the singular for exactly 1. */
export const plural = (n: number, one: string, many = `${one}s`): string => (n === 1 ? one : many);

export function groupFoundLine(count: number): string {
  return `${count} ${plural(count, 'כתובית', 'כתוביות')}`;
}

export interface CopyArgs {
  /** The source's display name. */
  source?: string;
  /** A language code; shown by its English name. */
  language?: string;
}

/** The sentence and the action for an error code. */
export function errorCopy(code: SubtitleErrorCode, a: CopyArgs = {}): ErrorCopy {
  const source = a.source ?? "המקור הזה";
  switch (code) {
    case 'offline':
      return { message: "אתה לא מחובר לאינטרנט.", action: 'נסה שוב' };
    case 'timeout':
    case 'error':
    case 'challenge':
      return { message: `${source} לא עונה.`, action: 'נסה שוב' };
    case 'limit':
      return { message: `${source} אומר שהגעת למגבלה של היום.`, action: 'השתמש במקור אחר' };
    case 'nothing':
      return { message: a.language ? `לא נמצאו כתוביות בשפה ${languageName(a.language)}.` : "לא נמצאו כתוביות.", action: 'שפה אחרת' };
    case 'missing':
      return { message: "הסרטון כבר לא שם.", action: 'סגור' };
    case 'CANT_WRITE':
      return { message: "Maglev לא יכול לכתוב בתיקייה הזו.", action: 'פתח תיקייה' };
    case 'NO_SPACE':
      return { message: "אין מספיק מקום.", action: 'סגור' };
    case 'VERIFY_FAILED':
      return { message: "הכתובית לא נשמרה כראוי.", action: 'נסה שוב' };
    case 'unreadable_text':
      return { message: UNREADABLE_TEXT, action: 'בחר כתובית אחרת' };
    case 'ambiguous_pack':
      return { message: AMBIGUOUS_PACK, action: 'בחר כתובית אחרת' };
    case 'REPLACE_DENIED':
      // Replace failed because another app (or an earlier install) owns the file. Never say "can't write to this folder" here.
      return { message: "הקובץ הזה שייך לאפליקציה אחרת. לשמור עותק שני במקום?", action: NAME_TAKEN_ACTIONS.keepBoth };
    case 'NAME_TAKEN':
      return { message: NAME_TAKEN_TITLE, action: NAME_TAKEN_ACTIONS.replace };
    case 'unsupported_archive':
    default:
      return { message: UNSUPPORTED_FILE, action: 'בחר כתובית אחרת' };
  }
}

// ---------------------------------------------------------------- the "Added" message and requests

/** The switch's line in Settings > Subtitles. */
export const AUTO_NEW_VIDEOS_SUBTITLE = "בשפות שלך, כש-Maglev פתוח";

/** The confirm sheet for the Settings switch. It always shows, because names go out in the background. */
export const AUTO_CONFIRM_TITLE = "להשיג כתוביות לסרטונים חדשים?";
export const AUTO_CONFIRM_BODY =
  "כש-Maglev פתוח, הוא שולח את שמות הסרטונים החדשים שהוספת למקורות הכתוביות שלך, ושומר כתובית כשאחת מתאימה. התאמות קרובות ממתינות לך.";
export const AUTO_CONFIRM_TURN_ON = "הפעל";
export const AUTO_CONFIRM_NOT_NOW = NOTICE_NOT_NOW;

/** The sheet's text. When the one-time notice was never accepted, it comes first and Turn on accepts both. */
export function autoConfirmBody(needsNotice: boolean, names: readonly string[]): string {
  return needsNotice ? `${privacyNotice(names)}\n\n${AUTO_CONFIRM_BODY}` : AUTO_CONFIRM_BODY;
}

/** Results only in languages the user didn't pick. */
export const foundInOtherOnly = (language: string): string => `נמצאו רק בשפה ${languageName(language)}`;

/** What TalkBack says for the card icon, by state. */
export const CARD_ICON_WORDS = {
  getting: "משיג כתוביות",
  saved: "הכתוביות נשמרו",
  'needs-look': "כתוביות: בחר אחת",
  none: "לא נמצאו כתוביות",
} as const;

// The multi-video sheet.
/** "Subtitles for 1 video", "Subtitles for 23 episodes". The singular is used for 1. */
export const multiTitle = (n: number, episodes = false): string => `כתוביות עבור ${n} ${episodes ? plural(n, 'פרק', 'פרקים') : plural(n, 'סרטון', 'סרטונים')}`;
export const USES_YOUR_LANGUAGES = "משתמש בשפות הכתוביות שלך";
export const CHANGE_LANGUAGES = 'שנה';
const MULTI_BUTTON_NONE = "השג כתוביות";
export const multiButton = (k: number): string => (k <= 0 ? MULTI_BUTTON_NONE : `השג כתוביות עבור ${k}`);
export const SKIP_LABEL = 'דלג';
/** Appended to a row whose title and detail match an earlier row's: " · 2nd", " · 3rd", " · 4th", " · 11th", " · 21st". */
export function ordinalSuffix(n: number): string {
  const tens = n % 100;
  const word = tens >= 11 && tens <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th';
  return ` \u00B7 ${n}${word}`;
}
export const nonVideoOne = (name: string): string => `${name} הוא מוזיקה, ולכן אין לו כתוביות.`;
export const nonVideoMany = (k: number): string => (k === 1 ? 'פריט אחד נוסף אינו סרטון, ולכן לא יקבל כתוביות.' : `${k} פריטים נוספים אינם סרטונים, ולכן לא יקבלו כתוביות.`);

/** A phase in words. */
export const PHASE_WORDS = {
  queued: "ממתין לקובץ",
  searching: 'משיג כתוביות…',
  saved: 'נשמר',
  'needs-pick': "התאמה קרובה · בחר",
  none: "לא נמצא · ערוך שם",
  'has-already': "כבר יש כתוביות",
  offline: "אתה לא מחובר לאינטרנט",
  limited: "הגעת למגבלת המקור",
  skipped: 'דולג',
  failed: "המקורות לא ענו",
  unavailable: "לא ניתן לשמור כאן",
} as const;

/** Summary line of status mode, e.g. "2 saved \u00B7 1 needs you". Empty when nothing to say. */
export function statusSummary(c: { saved: number; needsYou: number; waiting: number }): string {
  const parts: string[] = [];
  if (c.saved > 0) parts.push(`${c.saved} נשמרו`);
  if (c.needsYou > 0) parts.push(`${c.needsYou} ${c.needsYou === 1 ? 'דורש' : 'דורשים'} את תשומת לבך`);
  if (c.waiting > 0) parts.push(`${c.waiting} בהשגה`);
  return parts.join(' \u00B7 ');
}

// The Subtitles row on the download page.
export const ROW_LABEL = 'כתוביות';
export const ROW_NOT_STARTED = FILE_NOT_STARTED;
export const ROW_NOT_ASKED = "עוד לא התבקשו";
export const ROW_QUEUED_NO_LIST = "מתחיל כשרשימת הקבצים מגיעה";
export const ROW_QUEUED = "ממתין לקובץ";
export const ROW_SEARCHING = "משיג כתוביות…";
export const ROW_CLOSE_MATCH = "נמצאה התאמה קרובה";
export const ROW_NONE = "אין התאמה עדיין";
export const ROW_OFFLINE = "ממתין לאינטרנט";
export const ROW_LIMITED = "מקור עסוק · ינסה שוב בקרוב";
export const ROW_SKIPPED = 'דולג';
// Row states for a run that failed, cannot save, or needs the user.
export const ROW_FAILED = "המקורות לא ענו";
export const ROW_UNAVAILABLE = "לא ניתן לשמור כתוביות בתיקייה הזו";
export const ROW_NEEDS_OK = "דרוש אישור שלך";
export const ROW_BUTTONS = {
  find: 'מצא',
  cancel: 'ביטול',
  change: 'שנה',
  pick: "בחר אחת",
  // While the automatic search is still going: open the sheet and choose from what has come in.
  pickNow: "בחר עכשיו",
  editName: "ערוך שם",
  findMore: "מצא עוד",
  seeAll: "הצג הכול",
  tryAgain: "נסה שוב",
  review: 'בדוק',
  getSubtitles: "השג כתוביות",
} as const;
export const rowSaved = (language: string): string => `${languageName(language)} · נשמרו`;
export const rowSavedNoLanguage = 'נשמר';
export const rowHasAlready = (language: string | null): string => (language ? `כבר יש כתוביות בשפה ${languageName(language)}` : "כבר יש כתוביות");
/** Season pack: "8 of 10 saved · 2 need you". */
export function rowPackLine(c: { saved: number; total: number; needYou: number }): string {
  const base = `${c.saved} מתוך ${c.total} נשמרו`;
  return c.needYou > 0 ? `${base} · ${c.needYou} ${c.needYou === 1 ? 'דורש' : 'דורשים'} את תשומת לבך` : base;
}
/** What TalkBack reads: "Subtitles, {line}, button {label}". */
export const rowLabel = (line: string, button: string | null): string => (button ? `${ROW_LABEL}, ${line}, כפתור ${button}` : `${ROW_LABEL}, ${line}`);

// ---------------------------------------------------------------- sources that are off

export const TURN_ON_MORE_SOURCES = "הפעל עוד מקורות";
export const MORE_SOURCES = "עוד מקורות";

/** The sheet's line. When the video is anime and an anime source is off, it names that source. */
export function offSourcesLine(k: number, animeName: string | null = null): string {
  const line = k === 1 ? "מקור כתוביות אחד נוסף כבוי" : `${k} מקורות כתוביות נוספים כבויים`;
  if (!animeName) return line;
  return k === 1 ? `${line} (${animeName})` : `${line}, כולל ${animeName}`;
}

/** The multi-video sheet's summary tail, joined to the status summary. */
export const offSourcesTail = (k: number): string => (k === 1 ? "מקור אחד כבוי" : `${k} מקורות כבויים`);

/** The page row's line: "No match yet · 2 sources off". */
export const rowNoneOff = (k: number): string => `${ROW_NONE} \u00B7 ${offSourcesTail(k)}`;

// ---------------------------------------------------------------- a season

/** The main line of an episode row. */
export const episodeMain = (code: string, title: string): string => (title ? `${code} \u00B7 ${title}` : code);
/** "Saved · English". */
export const episodeSaved = (language: string | null): string => (language ? `נשמר \u00B7 ${languageName(language)}` : 'נשמר');
/** The button in the status sheet. */
export const useBestMatchFor = (k: number): string => `השתמש בהתאמה הטובה ביותר עבור ${k}`;
/** The page row's button. */
export const USE_BEST_MATCH = "השתמש בהתאמה הטובה ביותר";
/** While it runs. */
export const bulkProgress = (i: number, k: number): string => `שומר ${i} מתוך ${k}\u2026`;
/** The line after it finished. The second part is left out when nothing is left. */
export function bulkResult(saved: number, stillNeed: number): string {
  const head = `נשמרו ${saved}.`;
  return stillNeed > 0 ? `${head} ${stillNeed} עדיין ${stillNeed === 1 ? 'דורש' : 'דורשים'} את תשומת לבך.` : head;
}
