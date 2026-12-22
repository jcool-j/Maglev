// Plain-English glossary for the release-name tokens (BluRay, WEB-DL, x265 and so on).
// Pure TypeScript: no React, no engine, no network.
// Every key the parser can emit (TOKEN_KEYS in releaseName.ts) has one entry here.
// Quality tokens set chip: true and show as chips. Other keys set chip: false so the UI hides them.
// Copy never explains one term inside brackets of another: the UI links other terms as chips.

import { TOKEN_KEYS, type ParsedRelease } from './releaseName.ts';

export type TokenKey = (typeof TOKEN_KEYS)[number];

export interface GlossaryEntry {
  label: string;      // short chip text, e.g. "x265"
  plain: string;      // under 40 words, everyday English
  tradeoff?: string;  // one sentence: what you gain and what you lose
  phoneNote?: string; // one sentence about playback on a phone
  aka?: string[];     // other names people search for, e.g. "HEVC" for H.265
  chip: boolean;      // false hides the key from the UI
}

export type Chip = GlossaryEntry & { key: TokenKey };

export const GLOSSARY: Record<TokenKey, GlossaryEntry> = {
  // Sources: where the picture came from.
  cam: {
    label: 'CAM',
    plain: 'צילום מתוך אולם קולנוע. התמונה עשויה לרעוד או להיות מוסתרת, ומיקרופון האולם קולט גם את רעשי הקהל.',
    tradeoff: 'לרוב זה העותק הראשון ברשת, אבל התמונה והשמע באיכות נמוכה.',
    phoneNote: 'איכות נמוכה בכל מסך.',
    aka: ['HDCAM'],
    chip: true,
  },
  ts: {
    label: 'TS',
    plain: 'Filmed in a cinema like a CAM, but the sound is taken straight from the cinema\'s system. Picture is still poor.',
    tradeoff: 'שמע טוב מ-CAM, אבל התמונה עדיין באיכות נמוכה.',
    phoneNote: 'איכות נמוכה בכל מסך.',
    aka: ['TELESYNC'],
    chip: true,
  },
  tc: {
    label: 'TC',
    plain: 'עותק שהופק מסליל סרט ששימש בקולנוע. כיום הוא נדיר והאיכות משתנה.',
    tradeoff: 'יכול להיות חד, אבל נדיר והאיכות אינה אחידה.',
    phoneNote: 'כדאי להעדיף עותק מסטרימינג.',
    aka: ['TELECINE'],
    chip: true,
  },
  scr: {
    label: 'SCR',
    plain: 'עותק ביקורת שנשלח למבקרים או למצביעי פרסים, בדרך כלל עם סימן מים. לרוב התמונה פחות איכותית מזו של העותק המסחרי.',
    tradeoff: 'זמין מוקדם, אבל התמונה לרוב באיכות נמוכה יותר.',
    phoneNote: 'עדיף לבחור עותק מסטרימינג או מתקליטור.',
    aka: ['SCREENER'],
    chip: true,
  },
  hdtv: {
    label: 'HDTV',
    plain: 'הקלטה משידור טלוויזיה. האיכות סבירה, אבל לוגו הערוץ ופרסומות עלולים להופיע בתמונה.',
    tradeoff: 'לרוב קטן מעותק מתקליטור, אך עשוי לכלול לוגו ופרסומות.',
    phoneNote: 'מתאים לטלפון כשאין הרבה מקום.',
    chip: true,
  },
  webdl: {
    label: 'WEB-DL',
    plain: 'עותק שהתקבל משירות סטרימינג בדיוק כפי ששודר, ללא קידוד מחדש. בדרך כלל אין בו סמלי ערוץ.',
    tradeoff: 'עותק נקי בגודל בינוני. החדות מוגבלת לאיכות שהשירות שידר.',
    phoneNote: 'בחירה טובה לטלפון.',
    aka: ['WEBDL'],
    chip: true,
  },
  webrip: {
    label: 'WEBRip',
    plain: 'הקלטה של סטרים בזמן הניגון, שקודדה מחדש. בדרך כלל פחות חדה מ-WEB-DL, שנשמר כפי ששודר.',
    tradeoff: 'לרוב קצת פחות חד מ-WEB-DL, ובדרך כלל קטן יותר.',
    phoneNote: 'מתאים לטלפון.',
    chip: true,
  },
  web: {
    label: 'WEB',
    plain: 'עותק משירות סטרימינג. מהשם אי אפשר לדעת אם הוקלט או נשמר כפי ששודר. אם אין מידע נוסף, כדאי להתייחס אליו כאל WEBRip.',
    tradeoff: 'המקור לא ברור, ולכן כדאי להניח שהאיכות מעט נמוכה יותר.',
    phoneNote: 'מתאים לטלפון.',
    chip: true,
  },
  bluray: {
    label: 'BluRay',
    plain: 'עותק מתקליטור Blu-ray שקודד מחדש. התמונה טובה ביחס לגודל, אבל קידוד לא מוצלח עלול להיראות פחות טוב מ-WEB-DL.',
    tradeoff: 'בדרך כלל חד יותר מעותק סטרימינג, אבל גם גדול יותר.',
    phoneNote: 'טוב בטלפון אם יש מספיק מקום.',
    aka: ['Blu-ray'],
    chip: true,
  },
  remux: {
    label: 'REMUX',
    plain: 'הווידאו והשמע מהתקליטור הועתקו כפי שהם לקובץ חדש. זו איכות התמונה הגבוהה ביותר, אבל הקובץ שוקל לעיתים 20 GB ויותר.',
    tradeoff: 'איכות גבוהה מאוד, אבל לרוב הקובץ גדול מדי בשביל היתרון שהוא נותן בטלפון.',
    phoneNote: 'גדול מדי לרוב הטלפונים.',
    chip: true,
  },
  dvdrip: {
    label: 'DVDRip',
    plain: 'עותק מ-DVD ברזולוציה רגילה. התמונה פחות חדה מ-HD, אבל הקובץ בדרך כלל קטן.',
    tradeoff: 'קובץ קטן, אבל פחות חד מ-HD באופן ניכר.',
    phoneNote: 'מתאים למסך קטן אם המקום מוגבל מאוד.',
    chip: true,
  },
  hdrip: {
    label: 'HDRip',
    plain: 'עותק שקודד מחדש מעותק אחר, לרוב מסטרימינג. למרות השם, HDRip אינו HDR. האיכות בדרך כלל סבירה.',
    tradeoff: 'בדרך כלל באיכות סבירה, ללא צבעי HDR.',
    phoneNote: 'מתאים לטלפון.',
    chip: true,
  },

  // Resolutions: the number of lines of picture.
  '480p': {
    label: '480p',
    plain: 'רזולוציה רגילה. הקובץ קטן והתמונה פחות חדה, אבל זה מספיק למסך קטן כשאין הרבה מקום.',
    tradeoff: 'הקובץ הקטן ביותר, אבל התמונה פחות חדה מ-720p.',
    phoneNote: 'מתאים רק כשיש מעט מאוד מקום.',
    aka: ['SD'],
    chip: true,
  },
  '576p': {
    label: '576p',
    plain: 'רזולוציה רגילה עם מעט יותר פרטים מ-480p. נפוצה בטלוויזיה באירופה.',
    tradeoff: 'קצת יותר חד מ-480p, במחיר של קובץ גדול יותר.',
    phoneNote: 'מתאים למסך קטן.',
    aka: ['SD'],
    chip: true,
  },
  '720p': {
    label: '720p',
    plain: 'HD עם 720 שורות תמונה. תמונה ברורה וקובץ לא גדול, שמתאים לצפייה בטלפון.',
    tradeoff: 'קטן בערך בשליש לעומת 1080p, עם פחות פרטים במסך גדול.',
    phoneNote: 'בחירה טובה לטלפון.',
    aka: ['HD'],
    chip: true,
  },
  '1080p': {
    label: '1080p',
    plain: 'Full HD עם 1080 שורות תמונה. בטלפון זו לרוב נקודת האיזון בין חדות לגודל הקובץ.',
    tradeoff: 'חד מ-720p במסך גדול. בטלפון ההבדל קטן יותר, אבל הקובץ עדיין גדול יותר.',
    phoneNote: 'הבחירה הרגילה לטלפון.',
    aka: ['FHD', 'Full HD'],
    chip: true,
  },
  '2160p': {
    label: '2160p',
    plain: '4K Ultra HD, עם פי ארבעה פיקסלים מ-1080p. לעיתים קרובות יש גם HDR והקובץ גדול.',
    tradeoff: 'יותר פרטים, אבל הקובץ גדול ומעט טלפונים מציגים את ההבדל.',
    phoneNote: 'מעט מסכי טלפון מציגים את הפרטים הנוספים.',
    aka: ['4K', 'UHD'],
    chip: true,
  },
  '4320p': {
    label: '4320p',
    plain: '8K Ultra HD, עם פי ארבעה פיקסלים מ-4K. נדיר מאוד, הקבצים גדולים מאוד וכמעט שום מסך טלפון אינו מציג את כל הפרטים האלה.',
    tradeoff: 'יותר פרטים ממה שהטלפון יכול להציג, בקובץ גדול מאוד.',
    phoneNote: 'לא שימושי בטלפון.',
    aka: ['8K'],
    chip: true,
  },

  // Video codecs and encoders.
  avc: {
    label: 'H.264',
    plain: 'פורמט וידאו ותיק ונפוץ מאוד. כל טלפון Android יכול לנגן אותו.',
    tradeoff: 'נתמך בכל מקום, אבל הקובץ גדול יותר מ-H.265 באותה איכות.',
    phoneNote: 'ניגון חלק בכל טלפון.',
    aka: ['AVC'],
    chip: true,
  },
  hevc: {
    label: 'H.265',
    plain: 'פורמט חדש יותר. באותה איכות, הקובץ קטן ב-25% עד 40% בערך מקובץ H.264.',
    tradeoff: 'אותה תמונה בקובץ קטן יותר, אבל חלק מהטלפונים והטלוויזיות הישנים לא מנגנים אותו חלק.',
    phoneNote: 'מתנגן חלק ברוב הטלפונים שיוצרו בשנים האחרונות.',
    aka: ['HEVC'],
    chip: true,
  },
  av1: {
    label: 'AV1',
    plain: 'פורמט חדש שמפיק קבצים קטנים ואינו דורש דמי רישוי. טלפונים חדשים משתמשים בשבב הווידאו; ישנים משתמשים במעבד הראשי, מה שמאט את הניגון וצורך יותר סוללה.',
    tradeoff: 'קבצים קטנים, אבל ניגון חלק דורש בדרך כלל טלפון חדש יותר.',
    phoneNote: 'חלק רק בשבבים חדשים יחסית.',
    chip: true,
  },
  xvid: {
    label: 'XviD',
    plain: 'פורמט וידאו ישן שנתמך כמעט בכל מקום, אבל איכות התמונה נמוכה יותר לכל MB לעומת פורמטים חדשים.',
    tradeoff: 'נתמך כמעט בכל מקום, אבל האיכות נמוכה יחסית לגודל הקובץ.',
    phoneNote: 'עדיף פורמט חדש יותר.',
    chip: true,
  },
  vp9: {
    label: 'VP9',
    plain: 'פורמט וידאו של Google, בשימוש ב-YouTube ובאתרים נוספים. רוב הטלפונים מנגנים אותו.',
    tradeoff: 'איכות טובה יחסית לגודל, אבל פחות נפוץ בהורדות מ-H.265.',
    phoneNote: 'רוב הטלפונים יכולים לנגן אותו.',
    chip: true,
  },
  mpeg2: {
    label: 'MPEG-2',
    plain: 'פורמט ישן לתקליטורי DVD ולשידורי טלוויזיה. רוב הטלפונים מפענחים אותו בתוכנה, דבר שמאט את הניגון וצורך יותר סוללה.',
    tradeoff: 'נפוץ בתקליטורים ישנים, אבל הקובץ גדול ביחס לאיכות.',
    phoneNote: 'עלול להתנגן לאט בטלפון.',
    aka: ['MPEG2', 'H.262'],
    chip: true,
  },
  vc1: {
    label: 'VC-1',
    plain: 'פורמט ישן של Microsoft לתקליטורים ולהקלטות טלוויזיה. רוב הטלפונים מפענחים אותו בתוכנה, דבר שמאט את הניגון וצורך יותר סוללה.',
    tradeoff: 'שימושי בתקליטורים ישנים, אבל הפענוח איטי בטלפונים רבים.',
    phoneNote: 'עלול להתנגן לאט בטלפון.',
    aka: ['VC1', 'WMV9'],
    chip: true,
  },
  x264: {
    label: 'x264',
    plain: 'שם של מקודד חופשי ל-H.264. תיוג x264 מציין שקודדו מחדש את הקובץ ושזה אינו הסטרים המקורי.',
    tradeoff: 'מתנגן בכל מקום, אבל הקידוד מחדש עלול לאבד קצת פירוט לעומת המקור.',
    phoneNote: 'ניגון חלק בכל טלפון.',
    chip: true,
  },
  x265: {
    label: 'x265',
    plain: 'שם של מקודד חופשי ל-H.265. תיוג x265 מציין שקודדו מחדש את הקובץ, ולכן האיכות תלויה בהגדרות הקידוד.',
    tradeoff: 'קבצים קטנים יותר באותה איכות, אבל רמת הפירוט תלויה בהגדרות ששימשו להעלאה.',
    phoneNote: 'מתנגן חלק ברוב הטלפונים שיוצרו בשנים האחרונות.',
    chip: true,
  },

  // Bit depth.
  '8bit': {
    label: '8-bit',
    plain: 'כל צבע משתמש ב-8 סיביות, העומק המקובל ברוב הסרטונים. כמעט כל מסך ונגן תומכים בו.',
    tradeoff: 'נתמך בכל מקום, אבל בגוונים כהים עשויים להופיע פסי צבע.',
    phoneNote: 'מתנגן בכל טלפון.',
    chip: true,
  },
  '10bit': {
    label: '10-bit',
    plain: 'יותר גוונים לכל צבע, כדי ששמיים וצללים ייראו חלקים יותר.',
    tradeoff: 'תמונה חלקה יותר, אבל טלפונים וטלוויזיות ישנים עלולים שלא לפענח H.264 ב-10 סיביות.',
    phoneNote: 'מתאים לרוב הטלפונים, בעיקר עם H.265.',
    chip: true,
  },
  hi10p: {
    label: 'Hi10P',
    plain: 'קובץ H.264 שקודד ב-10 סיביות, נפוץ באנימה. שבבי הווידאו בטלפונים רבים לא תומכים בו, כך שהמעבד הראשי עושה את העבודה, לאט יותר ובצריכת סוללה גבוהה יותר.',
    tradeoff: 'מעברי צבע חלקים יותר, אבל הניגון איטי בטלפונים רבים.',
    phoneNote: 'לרוב איטי בטלפון. עדיף עותק ב-8 סיביות או ב-H.265.',
    aka: ['Hi10'],
    chip: true,
  },

  // HDR formats.
  hdr: {
    label: 'HDR',
    plain: 'אזורים בהירים בולטים יותר וטווח צבעים רחב יותר. במסך ללא HDR הנגן ממיר את התמונה, והתוצאה בדרך כלל נראית בסדר.',
    tradeoff: 'תמונה עשירה יותר, בדרך כלל בקובץ גדול יותר.',
    phoneNote: 'מסכי טלפון שתומכים ב-HDR מציגים אותו במלואו.',
    chip: true,
  },
  hdr10: {
    label: 'HDR10',
    plain: 'הפורמט הנפוץ ביותר ל-HDR, עם הגדרות בהירות אחידות לכל הסרט. Android דורש תמיכה בו ממכשירים שמצהירים על טווח דינמי גבוה.',
    tradeoff: 'פורמט ה-HDR שנתמך בהכי הרבה מכשירים.',
    phoneNote: 'עובד בטלפונים שתומכים ב-HDR.',
    chip: true,
  },
  hdr10plus: {
    label: 'HDR10+',
    plain: 'HDR10 עם הגדרות בהירות שמשתנות לפי הסצנה. התמיכה בו ב-Android אינה חובה. ללא תמיכה, הנגן חוזר ל-HDR10 רגיל.',
    tradeoff: 'תמונה קצת טובה יותר במסכים תומכים, ללא אובדן באחרים.',
    phoneNote: 'ברוב הטלפונים יוצג כ-HDR10.',
    aka: ['HDR10 Plus'],
    chip: true,
  },
  hlg: {
    label: 'HLG',
    plain: 'פורמט HDR לשידור, בעיקר בטלוויזיה חיה. Android דורש שגם טלפונים שתומכים ב-HDR10 יתמכו בו.',
    tradeoff: 'משמש בעיקר לשידורי טלוויזיה חיים.',
    phoneNote: 'נתמך בטלפונים עם HDR.',
    aka: ['Hybrid Log-Gamma'],
    chip: true,
  },
  sdr: {
    label: 'SDR',
    plain: 'טווח דינמי רגיל: טווח הבהירות והצבע הסטנדרטי. עובד בכל מסך ונגן.',
    tradeoff: 'התאימות הרחבה ביותר, עם תמונה פחות עשירה מ-HDR.',
    phoneNote: 'עובד בכל טלפון.',
    chip: true,
  },
  dv: {
    label: 'Dolby Vision',
    plain: 'Dolby\'s own HDR format, in several versions. Not every phone supports it, and some files have no backup picture, so players without support show green or purple colors.',
    tradeoff: 'תמונה עשירה במסך נתמך, אבל יש טלפונים ונגנים שלא יכולים להציג אותה.',
    phoneNote: 'דרושים טלפון ונגן שתומכים ב-Dolby Vision. אחרת עדיף עותק עם HDR10.',
    aka: ['DoVi', 'DV'],
    chip: true,
  },

  // Audio codecs and layouts.
  aac: {
    label: 'AAC',
    plain: 'פורמט שמע נפוץ ויעיל. עובד בכל טלפון ונגן.',
    tradeoff: 'קובץ קטן ותאימות רחבה, עם פחות פרטים משמע ללא אובדן.',
    phoneNote: 'עובד בכל טלפון.',
    chip: true,
  },
  ac3: {
    label: 'AC3',
    plain: 'שמע היקפי של Dolby Digital. הוא דחוס כדי לצמצם את הגודל. VLC ו-mpv מנגנים אותו. ב-MX Player נדרש תוסף.',
    tradeoff: 'שמע היקפי בקובץ קטן, עם פחות פרטים מפורמטים חדשים יותר.',
    phoneNote: 'מתנגן ב-VLC וב-mpv.',
    aka: ['Dolby Digital'],
    chip: true,
  },
  eac3: {
    label: 'DD+',
    plain: 'Dolby Digital Plus הוא פורמט היקפי חדש ויעיל יותר. שירותי סטרימינג משתמשים בו לעיתים לשמע Atmos.',
    tradeoff: 'איכות גבוהה מ-Dolby Digital באותו גודל, אבל נגנים ישנים עשויים לדרוש חבילת קודקים נוספת.',
    phoneNote: 'מתנגן ב-VLC וב-mpv.',
    aka: ['E-AC-3', 'DDP'],
    chip: true,
  },
  dts: {
    label: 'DTS',
    plain: 'שמע היקפי DTS שנפוץ בתקליטורים. הוא דחוס כדי לצמצם את הגודל. רוב הנגנים תומכים בו, לפעמים בעזרת תוסף.',
    tradeoff: 'שמע היקפי עשיר מסטריאו, אבל דחוס.',
    phoneNote: 'מתנגן ב-VLC וב-mpv.',
    chip: true,
  },
  dtshd: {
    label: 'DTS-HD',
    plain: 'גרסה איכותית של שמע היקפי DTS לתקליטורים. הקובץ גדול מאוד, וטלפונים בדרך כלל ממירים את הערוצים לפחות ערוצים, כך שחלק גדול מהמידע מתבזבז.',
    tradeoff: 'שמע עשיר במערכת ביתית. בטלפון רוב היתרון לא נשמע.',
    phoneNote: 'בטלפון השמע לרוב מומר לפחות ערוצים, כך שהגודל לא משתלם.',
    chip: true,
  },
  truehd: {
    label: 'TrueHD',
    plain: 'שמע תקליטור ללא אובדן של Dolby, לעיתים עם Atmos. הקובץ גדול מאוד, וטלפונים לרוב ממירים אותו לפחות ערוצים.',
    tradeoff: 'איכות מלאה בקולנוע ביתי, אבל גודל מיותר בטלפון.',
    phoneNote: 'בדרך כלל מומר לפחות ערוצים, ולכן הגודל לא משתלם בטלפון.',
    aka: ['Dolby TrueHD'],
    chip: true,
  },
  flac: {
    label: 'FLAC',
    plain: 'שמע ללא אובדן, ששומר על כל פרטי המקור בקובץ קטן יותר משמע גולמי. מתנגן כמעט בכל טלפון.',
    tradeoff: 'כל פרטי המקור, בקובץ גדול יותר מפורמטים דחוסים עם אובדן.',
    phoneNote: 'מתנגן כמעט בכל טלפון.',
    chip: true,
  },
  opus: {
    label: 'Opus',
    plain: 'פורמט שמע חדש ויעיל שנותן איכות טובה בקובץ קטן. מתנגן בטלפוני Android עדכניים.',
    tradeoff: 'קטן וצלול, אבל חלק מהנגנים הישנים לא מזהים אותו.',
    phoneNote: 'מתנגן בטלפוני Android עדכניים.',
    chip: true,
  },
  mp3: {
    label: 'MP3',
    plain: 'פורמט שמע ותיק שנתמך במכשירים רבים. הוא מתאים לרוב השימושים, אבל מאבד מעט פרטים.',
    tradeoff: 'תאימות רחבה, עם פחות פירוט לכל MB לעומת פורמטים חדשים יותר.',
    phoneNote: 'מתנגן בכל טלפון.',
    aka: ['MPEG-1 Layer 3'],
    chip: true,
  },
  atmos: {
    label: 'Atmos',
    plain: 'שמע היקפי עם תחושת גובה. בטלפון הוא מתנגן כסטריאו רגיל.',
    tradeoff: 'צליל תלת-ממדי במערכת ביתית, אבל צליל רגיל בטלפון.',
    phoneNote: 'בטלפון מתנגן כסטריאו או כשמע היקפי רגיל.',
    aka: ['Dolby Atmos'],
    chip: true,
  },
  channels: {
    label: 'Channels',
    plain: 'מספר ערוצי השמע. לדוגמה, 5.1 הוא חמישה רמקולים עיקריים וסאב-וופר, ו-2.0 הוא סטריאו.',
    phoneNote: 'טלפונים ממירים שמע היקפי לסטריאו, ולכן 2.0 מספיק.',
    chip: false,
  },

  // Languages and subtitles.
  multi: {
    label: 'Multi-audio',
    plain: 'לקובץ יש שמע ביותר משפה אחת, למשל אנגלית וצרפתית. בחר את השפה בנגן.',
    tradeoff: 'יותר שפות לבחירה, לרוב בקובץ מעט גדול יותר.',
    aka: ['MULTi'],
    chip: true,
  },
  hardsub: {
    label: 'Burned-in subs',
    plain: 'הכתוביות מוטמעות בתמונה, כך שאי אפשר להסתיר אותן או לשנות את העיצוב. אם לא צריך אותן דרך קבע, עדיף עותק עם קובצי כתוביות נפרדים.',
    tradeoff: 'הכתוביות מופיעות תמיד, בלי אפשרות לכבות אותן.',
    aka: ['HC'],
    chip: true,
  },

  // Release flags and editions: not quality chips.
  proper: {
    label: 'PROPER',
    plain: 'גרסה חדשה מקבוצה אחרת, שמתקנת תקלה בעותק הקודם. לרוב עדיפה מבין השתיים.',
    chip: false,
  },
  repack: {
    label: 'REPACK',
    plain: 'אותה קבוצה פרסמה את העותק מחדש כדי לתקן תקלה בפרסום הראשון.',
    chip: false,
  },
  rerip: {
    label: 'RERIP',
    plain: 'הקלטה חדשה שמחליפה הקלטה קודמת, לרוב כדי לתקן תקלה.',
    chip: false,
  },
  internal: {
    label: 'iNTERNAL',
    plain: 'עותק שהופץ תחילה בתוך קבוצת הפצה אחת, או תויג כדי שלא ייחשב לכפילות. זו לא אזהרה.',
    chip: false,
  },
  extended: {
    label: 'EXTENDED',
    plain: 'גרסה ארוכה יותר של הסרט, עם סצנות שלא הופיעו בגרסת הקולנוע.',
    chip: false,
  },
  remastered: {
    label: 'REMASTERED',
    plain: 'עותק שעבר שיפור מחומר המקור. הצבעים עשויים להיראות אחרת מאשר בעותקים ישנים.',
    chip: false,
  },
  hybrid: {
    label: 'HYBRID',
    plain: 'עותק ששולב מכמה מקורות, כך שחלקים ממנו יכולים להגיע מגרסאות שונות.',
    chip: false,
  },
  '3d': {
    label: '3D',
    plain: 'גרסה עם תחושת עומק למסכי תלת-ממד. בדרך כלל אין לה יתרון בטלפון.',
    chip: false,
  },

  // Non-quality name parts: hidden from the UI.
  service: {
    label: 'Service',
    plain: 'שירות הסטרימינג שממנו נלקח העותק, למשל Amazon או Netflix.',
    chip: false,
  },
  year: {
    label: 'Year',
    plain: 'שנת היציאה של הסרט או הסדרה, שעוזרת להבחין בין גרסאות חדשות לסרטי המשך.',
    chip: false,
  },
  season: {
    label: 'Season',
    plain: 'מספר העונה בסדרה, למשל S02 בשם הקובץ.',
    chip: false,
  },
  episode: {
    label: 'Episode',
    plain: 'מספר הפרק בעונה, למשל E05 בשם הקובץ.',
    chip: false,
  },
  complete: {
    label: 'Complete pack',
    plain: 'עונה שלמה בהורדה אחת, ולא פרק בודד.',
    chip: false,
  },
  group: {
    label: 'Group',
    plain: 'שם הקבוצה שהפיצה את העותק. השם לא מעיד על איכות העותק.',
    chip: false,
  },
  extension: {
    label: 'File type',
    plain: 'סיומת שם הקובץ, למשל mkv לווידאו או exe לתוכנות.',
    chip: false,
  },
};

/** The glossary entry for one token key, or undefined for a key it does not know. */
export function explain(key: string): GlossaryEntry | undefined {
  return Object.prototype.hasOwnProperty.call(GLOSSARY, key) ? GLOSSARY[key as TokenKey] : undefined;
}

/**
 * Ordered chips for a parsed release: quality tokens only, in the order they
 * appear in the name, one chip per key. Never throws.
 */
export function chipsFor(parsed: Pick<ParsedRelease, 'tokens'>): Chip[] {
  const seen = new Set<string>();
  const out: Chip[] = [];
  for (const token of parsed.tokens ?? []) {
    if (seen.has(token.key)) continue;
    const entry = explain(token.key);
    if (!entry || !entry.chip) continue;
    seen.add(token.key);
    out.push({ ...entry, key: token.key as TokenKey });
  }
  return out;
}
