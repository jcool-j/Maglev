/**
 * Settings › Tips.
 * `focus` is the settings search id of the row to scroll to and highlight (utils/settingsIndex.ts, the same
 * mechanism a search result uses). A card whose feature is only on the video-sites branch carries `needs`.
 */
import type { PixelIconName } from '../components/PixelIcon';

export type TipTopicId = 'yours' | 'links' | 'browser' | 'finding' | 'subtitles' | 'downloads' | 'data' | 'phone';

export interface TipTopic {
  id: TipTopicId;
  name: string;
  icon: PixelIconName;
}

export interface TipAction {
  /** The button text. */
  label: string;
  /** Screen the button opens, or (with `steps`) the screen the steps sheet offers at its end. */
  route?: string;
  /** Settings search id of the row to scroll to on that screen. */
  focus?: string;
  /** Numbered steps shown in a sheet. A card with steps gets the outlined button. */
  steps?: string[];
  /** Label of the sheet's own button when a card has both steps and a route. */
  routeLabel?: string;
}

export interface Tip {
  id: string;
  topic: TipTopicId;
  title: string;
  body: string;
  where: string;
  action: TipAction;
  icon: PixelIconName;
  /** Hidden unless this feature exists in the build. */
  needs?: 'videoSites';
}

export const tipsCopy = {
  title: "טיפים",
  rowValue: "מדריכי שימוש",
  topicsTitle: "נושאים",
  steps: "שלבים",
  pickTopic: "בחר נושא אחר",
  prev: "הטיפ הקודם",
  next: "הטיפ הבא",
  done: "סיום",
  whereLabel: "איפה זה נמצא",
  tipCount: (n: number) => (n === 1 ? "טיפ אחד" : `${n} טיפים`),
  position: (i: number, n: number) => `${i} / ${n}`,
  endTitle: (topic: string) => `זה הכול על ${topic}`,
  endBody: (n: number, topic: string) => `הבא: ${n === 1 ? 'טיפ אחד' : `${n} טיפים`} על ${topic}.`,
  endNext: (topic: string) => `הבא: ${topic}`,
  topicLabel: (name: string, n: number) => `נושא: ${name}, ${n === 1 ? 'טיפ אחד' : `${n} טיפים`}. שנה נושא`,
} as const;

export const TIP_TOPICS: readonly TipTopic[] = [
  { id: 'yours', name: 'התאמה אישית', icon: 'interface' },
  { id: 'links', name: 'הוספת קישורים', icon: 'link' },
  { id: 'browser', name: 'דפדפן', icon: 'network' },
  { id: 'finding', name: 'חיפוש תוכן', icon: 'search' },
  { id: 'subtitles', name: 'כתוביות', icon: 'subtitles' },
  { id: 'downloads', name: 'הורדות', icon: 'download' },
  { id: 'data', name: 'נתונים וסוללה', icon: 'bandwidth' },
  { id: 'phone', name: 'שילוב עם הטלפון', icon: 'bell' },
];

export const TIPS: readonly Tip[] = [
  // Make it yours
  { id: 'font', topic: 'yours', icon: 'text-size', title: "בחר סגנון גופן", body: "נקי, רטרו או מונו. רטרו נותן ל-Maglev מראה של פיקסלים.", where: "הגדרות ‹ מראה ‹ גופן", action: { label: 'שינוי גופן', route: '/settings/interface', focus: 'appearance-font' } },
  { id: 'accent', topic: 'yours', icon: 'interface', title: "בחר צבע הדגשה", body: "שמונה צבעים. הצבע שבחרת ישמש לכפתורים ולהדגשות ב-Maglev.", where: "הגדרות ‹ מראה ‹ צבע הדגשה", action: { label: 'שינוי צבע הדגשה', route: '/settings/interface', focus: 'appearance-accent' } },
  { id: 'app-icon', topic: 'yours', icon: 'file-app', title: "שנה את סמל האפליקציה", body: "בחר סמל אחר למסך הבית. הוא משתנה כשאתה יוצא מ-Maglev.", where: "הגדרות ‹ מראה ‹ סמל האפליקציה", action: { label: 'שינוי סמל האפליקציה', route: '/settings/interface', focus: 'appearance-app-icon' } },
  { id: 'mode', topic: 'yours', icon: 'moon', title: "בחר בהיר, כהה או מערכת", body: "\"מערכת\" עוקב אחרי הטלפון שלך. OLED ו-Dim משאירים את Maglev כהה.", where: "הגדרות ‹ מראה ‹ מצב", action: { label: 'שינוי מצב תצוגה', route: '/settings/interface', focus: 'appearance-mode' } },
  { id: 'tabs', topic: 'yours', icon: 'grid', title: "בחר את הלשוניות שלך", body: "הצג את הלשוניות שאתה משתמש בהן, הסתר את השאר, וגרור אותן לסדר שלך.", where: "הגדרות ‹ מראה ‹ לשוניות", action: { label: 'שינוי לשוניות', route: '/settings/interface', focus: 'appearance-tabs' } },
  { id: 'density', topic: 'yours', icon: 'card-text', title: "קומפקטי או מפורט", body: "קומפקטי מציג מהירות וזמן שנותר. מפורט מוסיף כמויות, חיבורים וזמנים.", where: "הגדרות › מראה › מראה דף ההורדה", action: { label: 'שינוי תצוגת פרטי ההורדה', route: '/settings/interface', focus: 'appearance-transfer-details' } },
  { id: 'video-defaults', topic: 'yours', icon: 'file-video', needs: 'videoSites', title: "קבע את ברירות המחדל של הווידאו", body: "בחר אם קישור וידאו נשמר כווידאו או כשמע, את האיכות ואת שפת הצליל. כרטיס הווידאו משתמש בהן.", where: "הגדרות ‹ אתרי וידאו ‹ שמור כ", action: { label: 'פתיחת הגדרות אתרי הווידאו', route: '/settings/video-sites', focus: 'video-sites-type' } },
  { id: 'audio-defaults', topic: 'yours', icon: 'file-audio', needs: 'videoSites', title: "קבע את ברירות המחדל של השמע", body: "איכות שמע, פורמט שמע וקצב סיביות של MP3 הם הבחירות ההתחלתיות לכרטיס הווידאו, לאפשרויות ההורדה ולרשימות השמעה. אפשר לשנות אותן לכל סרטון.", where: "הגדרות ‹ אתרי וידאו ‹ איכות שמע", action: { label: 'פתיחת הגדרות איכות השמע', route: '/settings/video-sites', focus: 'video-sites-audio-quality' } },

  // Getting links in
  { id: 'share', topic: 'links', icon: 'share', title: "שתף קישור ל-Maglev", body: "בכל אפליקציה, הקש על \"שתף\" ובחר ב-Maglev. כרטיס קטן נפתח מעל האפליקציה, כך שאתה נשאר איפה שהיית.", where: "כל אפליקציה ‹ שתף ‹ Maglev", action: { label: 'הצגת השלבים', steps: ['בכל אפליקציה, פתח את הקישור והקש על „שיתוף”.', 'בחר ב-Maglev בתפריט השיתוף.', 'הקש על „הורדה”. תישאר באותה אפליקציה.'] } },
  { id: 'text-menu', topic: 'links', icon: 'copy', title: "הורד עם Maglev", body: "בחר קישור בכל מקום. \"הורד עם Maglev\" נמצא בתפריט הטקסט, לפעמים תחת ⋮.", where: "כל אפליקציה ‹ בחר קישור ‹ תפריט טקסט", action: { label: 'הצגת השלבים', steps: ['לחץ לחיצה ארוכה על הקישור כדי לבחור בו.', 'Tap Download with Maglev. If you don\'t see it, tap ⋮ first.', 'בחלונית שנפתחת, הקש על „הורדה”.'] } },
  { id: 'clipboard', topic: 'links', icon: 'clipboard', title: "העתק קישור, Maglev מציע אותו", body: "העתק קישור בכל אפליקציה, ואז פתח את Maglev. הקשה אחת מורידה אותו. Android מציג הודעה כשהוא קורא את הקישור.", where: 'Settings › Adding and finishing › Ask about copied links', action: { label: 'Change clipboard setting', route: '/settings/downloads', focus: 'downloads-offer-links' } },
  { id: 'magnets', topic: 'links', icon: 'magnet', title: "קישורי magnet וקובצי torrent", body: "הקש על קישור magnet או על קובץ torrent באפליקציה אחרת. Maglev פותח \"הוסף torrent\", שבו אתה בוחר קבצים ומקיש \"הוסף\".", where: "כל אפליקציה ‹ הקש על קישור magnet או torrent", action: { label: 'הצגת השלבים', steps: ['הקש על קישור magnet בדף אינטרנט.', 'אם הטלפון שואל באיזו אפליקציה לפתוח את הקישור, בחר ב-Maglev.', 'סמן את הקבצים הרצויים והקש על „הוספה”.'] } },
  { id: 'video-sites', topic: 'links', icon: 'link', needs: 'videoSites', title: "הורד סרטונים מ-YouTube, X, Instagram ועוד", body: 'Paste a link to a video page, or share it to Maglev. Maglev lists the qualities and you pick one. Some sites may fail.', where: "העברות ‹ + ‹ הקלד קישור", action: { label: 'Type a link', route: '/add-torrent' } },
  { id: 'quick-card', topic: 'links', icon: 'share', needs: 'videoSites', title: "כרטיס הווידאו מהשיתוף", body: "שתף קישור וידאו ל-Maglev וכרטיס נפתח מעל האפליקציה. הקש \"הורד\" כדי לשמור באיכות הרגילה שלך, או \"עוד אפשרויות\" כדי לבחור.", where: "כל אפליקציה ‹ שתף ‹ Maglev", action: { label: 'הצגת השלבים', steps: ['בכל אפליקציה, פתח את הסרטון והקש על „שיתוף”.', 'בחר ב-Maglev. כרטיס ייפתח מעל האפליקציה.', 'הקש על „הורדה”, או על „אפשרויות נוספות” כדי לבחור לפני ההורדה.'] } },
  { id: 'any-site', topic: 'links', icon: 'search', needs: 'videoSites', title: "אתר ש-Maglev לא מונה", body: "Maglev יכול לחפש סרטון כמעט בכל דף. הוא עוצר אחרי כ-20 שניות. אם אין סרטון, הוא מציע לפתוח את הדף בדפדפן של Maglev.", where: "העברות ‹ + ‹ הקלד קישור", action: { label: 'הקלדת קישור', route: '/add-torrent' } },
  { id: 'multiple-links', topic: 'links', icon: 'queue', title: "הוסף כמה קישורים בבת אחת", body: "הדבק רשימת קישורים, או ייבא קובץ txt. Maglev מוצא כל קישור, אתה מסמן את אלה שאתה רוצה, והקשה אחת מוסיפה אותם.", where: "העברות ‹ + ‹ הוסף כמה קישורים", action: { label: 'הצגת השלבים', steps: ['במסך ההעברות, הקש על +.', 'הקש על „הוסף כמה קישורים”.', 'הדבק את הקישורים או הקש על „ייבוא קובץ .txt”.', 'הקש על „סקירה”, סמן את הקישורים הרצויים והקש על „הוספה”.'] } },
  { id: 'playlist', topic: 'links', icon: 'queue', needs: 'videoSites', title: "בחר סרטונים מרשימת השמעה", body: "שתף או הדבק קישור לרשימת השמעה. סמן את הסרטונים שאתה רוצה ו-Maglev מוסיף אותם אחד אחד ברקע. הקש \"הפסק להוסיף\" כשיש לך מספיק.", where: "כל אפליקציה ‹ שתף ‹ Maglev ‹ בחר סרטונים", action: { label: 'הצגת השלבים', steps: ['שתף קישור לרשימת השמעה עם Maglev או הדבק אותו.', 'הקש על „בחר סרטונים”.', 'סמן את הסרטונים הרצויים והקש על „הורדה”.', 'כדי לעצור לפני הסיום, הקש על „הפסק להוסיף”.'] } },
  { id: 'music-links', topic: 'links', icon: 'file-audio', needs: 'videoSites', title: "שירים ואלבומים מאתרי מוזיקה", body: 'Share or paste a song, album or playlist link from YouTube Music, SoundCloud, Bandcamp, Audiomack or JioSaavn. It saves as audio. For an album or playlist, tick the songs you want.', where: "כל אפליקציה ‹ שתף ‹ Maglev", action: { label: 'Type a link', route: '/add-torrent' } },
  { id: 'spotlight', topic: 'links', icon: 'file-video', needs: 'videoSites', title: "סרטוני Snapchat Spotlight", body: "שתף קישור Spotlight ל-Maglev ושמור את הסרטון כמו כל סרטון אחר.", where: "Snapchat ‹ שתף ‹ Maglev", action: { label: 'הקלדת קישור', route: '/add-torrent' } },
  { id: 'open-with', topic: 'links', icon: 'external', title: "פתח קישורי אינטרנט ב-Maglev", body: "בחר ב-Maglev כשהטלפון שואל איזו אפליקציה תפתח קישור אינטרנט. Maglev פותח את הדף בדפדפן שלו ומציג את הסרטונים והקבצים שבו.", where: "הגדרות ‹ דפדפן ‹ כללי ‹ פתח קישורים מאפליקציות אחרות", action: { label: 'פתיחת ההגדרה', route: '/settings/browser-general', focus: 'browser-open-links' } },
  { id: 'firefox', topic: 'links', icon: 'external', title: "הורדות מ-Firefox", body: "Firefox ודפדפנים שנבנו עליו יכולים להעביר קובץ ל-Maglev כשהם שואלים איזו אפליקציה תנהל את ההורדה.", where: "Firefox ‹ קובץ להורדה ‹ רשימת האפליקציות", action: { label: 'הצגת השלבים', steps: ['ב-Firefox, הקש על קישור לקובץ.', 'כשתישאל באיזו אפליקציה לנהל את ההורדה, בחר ב-Maglev.', 'בכרטיס שנפתח, הקש על „הורדה”.'] } },

  // Browser
  { id: 'browser', topic: 'browser', icon: 'network', title: "ל-Maglev יש דפדפן", body: "פתח דף ו-Maglev מציג את הסרטונים והקבצים שבו.", where: "לשונית הדפדפן", action: { label: 'פתיחת הדפדפן', route: '/browse' } },
  { id: 'long-press', topic: 'browser', icon: 'file-video', title: "לחיצה ארוכה על סרטון", body: "בכל דף, לחץ לחיצה ארוכה על סרטון כדי להוריד אותו או את הסטרים שלו.", where: "דפדפן ‹ כל דף עם סרטון", action: { label: 'הצגת השלבים', steps: ['בדף, לחץ לחיצה ארוכה על הסרטון.', 'בחר בתפריט „הורדת וידאו”.'] } },
  { id: 'header-swipe', topic: 'browser', icon: 'forward', title: "החלק את הכותרת כדי להחליף לשוניות", body: "החלק שמאלה או ימינה על הכותרת כדי להחליף לשוניות. החלק למטה כדי לראות את כולן.", where: "דפדפן ‹ החלק את הכותרת", action: { label: 'הצגת השלבים', steps: ['החלק את הכותרת ימינה כדי לעבור ללשונית הקודמת.', 'החלק שמאלה כדי לעבור ללשונית הבאה.', 'החלק למטה כדי לראות את כל הלשוניות.'] } },
  { id: 'private', topic: 'browser', icon: 'lock', title: "גלישה פרטית", body: "לא שומר היסטוריה או לשוניות פתוחות. קובצי Cookie ודפים שמורים מאתרים שביקרת בהם נמחקים כשאתה יוצא. אחסון אתרים וקובצי Cookie של צד שלישי עשויים להישאר.", where: "הגדרות ‹ דפדפן ‹ פרטיות ונתוני אתרים", action: { label: 'הפעלה', route: '/settings/browser-privacy', focus: 'browser-private-browsing' } },
  { id: 'bookmarks', topic: 'browser', icon: 'bookmark', title: "סימניות", body: "בחר \"הוסף סימנייה\" בתפריט הדף. סימניות מוצגות בדף הפתיחה וכשאתה מקליד כתובת.", where: "דפדפן ‹ תפריט הדף ⋮ ‹ הוסף סימנייה", action: { label: 'פתיחת סימניות', route: '/browser-bookmarks' } },
  { id: 'dark-pages', topic: 'browser', icon: 'sun', title: "דפים כהים", body: "מחשיך דפים שיש להם רק מראה בהיר, כש-Maglev כהה.", where: "הגדרות ‹ דפדפן ‹ כללי ‹ דפים כהים", action: { label: 'פתיחת ההגדרה לדפים כהים', route: '/settings/browser-general', focus: 'browser-dark-pages' } },
  { id: 'ad-blocking', topic: 'browser', icon: 'shield', title: "פרסומות חסומות, ההחלטה שלך", body: "פרסומות ומעקבים חסומים. אפשר לאתרים שאתה רוצה לתמוך בהם להציג פרסומות.", where: "הגדרות ‹ דפדפן ‹ פרסומות וחלונות קופצים", action: { label: 'פתיחת חסימת פרסומות', route: '/settings/browser-blocking', focus: 'browser-ad-blocking' } },
  { id: 'filter-lists', topic: 'browser', icon: 'filter', title: "בחר את רשימות הסינון שלך", body: "בחר אילו רשימות של פרסומות ומעקבים Maglev חוסם. רשימה שאתה מפעיל מורדת מיד.", where: "הגדרות ‹ דפדפן ‹ פרסומות וחלונות קופצים ‹ רשימות סינון", action: { label: 'פתיחת רשימות הסינון', route: '/settings/browser-blocking', focus: 'browser-block-lists' } },
  { id: 'cookie-notices', topic: 'browser', icon: 'close', title: "פחות חלונות קופצים של Cookie", body: "הודעות Cookie ובאנרים של \"פתח באפליקציה\" מוסתרים כברירת מחדל. אם אתר מפסיק לעבוד, כבה את הרשימה הזו.", where: "הגדרות ‹ דפדפן ‹ רשימות סינון ‹ הפרעות", action: { label: 'פתיחת רשימות „הפרעות”', route: '/settings/browser-blocklists', focus: 'browser-group-annoyances' } },
  { id: 'site-blocking', topic: 'browser', icon: 'shield', title: "כבה את החסימה לאתר אחד", body: "אתר שלא עובד כשהחסימה פועלת אפשר לשחרר. שאר האתרים נשארים חסומים.", where: "דפדפן ‹ תפריט הדף ⋮ ‹ הגדרות אתר ‹ חסימה באתר הזה", action: { label: 'הצגת השלבים', steps: ['פתח את האתר בדפדפן והקש על ⋮.', 'הקש על „הגדרות אתר”.', 'כבה את „חסימה באתר הזה”.'], route: '/settings/browser-blocking', focus: 'browser-allowed-ads', routeLabel: 'פתיחת רשימת האתרים המורשים' } },
  { id: 'reload-without', topic: 'browser', icon: 'retry', title: "הדף נראה שבור?", body: "טען אותו מחדש פעם אחת בלי חסימה. החסימה חוזרת בדף הבא.", where: "דפדפן ‹ תפריט הדף ⋮ ‹ טען מחדש בלי חסימה", action: { label: 'הצגת השלבים', steps: ['פתח את הדף בדפדפן והקש על ⋮.', 'הקש על „טען מחדש בלי חסימה”.', 'כשתסיים, הקש על „הפעל אותה שוב” בתחתית הדף.'] } },
  { id: 'popups', topic: 'browser', icon: 'warning', title: "חסום חלונות קופצים, אתר אחרי אתר", body: "חלונות קופצים מאתר שואלים קודם. חסום אתר, או אפשר אותו פעם אחת, מכרטיס החלון הקופץ. אפשר לבטל תוך חמש שניות.", where: "דפדפן ‹ מנעול או תפריט הדף ⋮ ‹ הגדרות אתר", action: { label: 'פתיחת הגדרות החסימה', route: '/settings/browser-blocking', focus: 'browser-popups-ask' } },
  { id: 'pull-reload', topic: 'browser', icon: 'retry', title: "משוך למטה כדי לרענן", body: "משוך למטה בראש הדף כדי לטעון אותו מחדש.", where: "דפדפן ‹ ראש כל דף", action: { label: 'הצגת השלבים', steps: ['פתח דף בדפדפן.', 'משוך כלפי מטה מראש הדף.', 'שחרר כדי לטעון את הדף מחדש.'] } },
  { id: 'third-party-cookies', topic: 'browser', icon: 'shield', title: "חסום Cookie מאתרים אחרים", body: "מונע מאתרים אחרים להגדיר קובצי Cookie בזמן שאתה גולש, מה שמגביל את היכולת שלהם לעקוב אחריך.", where: "הגדרות ‹ דפדפן ‹ פרטיות ונתוני אתרים", action: { label: 'פתיחת הגדרות פרטיות', route: '/settings/browser-privacy', focus: 'browser-block-cookies' } },
  { id: 'https-first', topic: 'browser', icon: 'lock', title: 'Use https when possible', body: 'Opens the secure version of a site first, and falls back to http if it fails.', where: "הגדרות ‹ דפדפן ‹ עוד", action: { label: 'Open more browser settings', route: '/settings/browser-more', focus: 'browser-https-first' } },
  { id: 'search-engine', topic: 'browser', icon: 'search', title: "הוסף מנוע חיפוש משלך", body: "השתמש באתר כמו SearXNG או Kagi למילים שאתה מקליד בשורת הכתובת.", where: "הגדרות ‹ דפדפן ‹ כללי ‹ הוסף מנוע חיפוש", action: { label: 'הוספת מנוע חיפוש', route: '/settings/browser-general', focus: 'browser-add-search-engine' } },

  // Finding things
  { id: 'search', topic: 'finding', icon: 'search', title: "חפש בהרבה מקורות בבת אחת", body: "לשונית החיפוש שואלת הרבה מקורות torrent יחד וממיינת את מה שנמצא. מקורות למבוגרים נשארים מוסתרים עד שתפעיל אותם.", where: "לשונית החיפוש", action: { label: 'פתיחת החיפוש', route: '/search' } },
  { id: 'watch', topic: 'finding', icon: 'alarm', title: "עקוב אחרי כותרת", body: "עקוב אחרי חיפוש ו-Maglev בודק ברקע. הוא מודיע לך כשמופיע עותק חדש.", where: "חיפוש ‹ עקוב. שמורים: הגדרות ‹ מעקבים", action: { label: 'פתיחת המעקבים', route: '/settings/watch' } },
  { id: 'feeds', topic: 'finding', icon: 'feeds', title: "פרקים חדשים מעצמם", body: "הוסף פיד וכלל, ופרקים חדשים יורדים מעצמם.", where: "לשונית הפידים. הפעל אותה ב: הגדרות ‹ מראה ‹ לשוניות", action: { label: 'פתיחת הפידים', route: '/feeds' } },
  { id: 'share-magnet', topic: 'finding', icon: 'share', title: "שתף בלי להוסיף", body: "הקש על תוצאת חיפוש, ואז \"שתף\" או \"העתק\" כדי להעביר את קישור ה-magnet שלה.", where: "חיפוש ‹ הקש על תוצאה", action: { label: 'פתיחת החיפוש', route: '/search' } },
  { id: 'jackett', topic: 'finding', icon: 'link', title: "הבא את Jackett או Prowlarr", body: "כבר מריץ Jackett או Prowlarr? חבר אותו והתוצאות שלו מצטרפות לחיפוש.", where: "הגדרות ‹ מקורות חיפוש", action: { label: 'חיבור שירות', route: '/settings/search-providers', focus: 'search-jackett' } },

  // Subtitles
  { id: 'subtitles', topic: 'subtitles', icon: 'subtitles', title: "כתוביות בהקשה אחת", body: "מצא כתוביות ממקורות חינמיים, עם כמה מופעלים מראש. לא צריך חשבון. הפעל \"קבל כתוביות לסרטונים חדשים\" ו-Maglev מחפש כשכל אחד מסתיים.", where: "הגדרות ‹ כתוביות", action: { label: 'פתיחת הגדרות הכתוביות', route: '/settings/subtitles', focus: 'subtitles-sources' } },
  { id: 'season', topic: 'subtitles', icon: 'subtitles', title: "עונה שלמה בבת אחת", body: "שורה אחת לכל פרק. \"השתמש בהתאמה הטובה ביותר עבור N\" שומר כל פרק שיש לו התאמה, בהקשה אחת.", where: "העברות ‹ פתח את העונה ‹ כתוביות", action: { label: 'הצגת השלבים', steps: ['פתח את העונה במסך ההעברות.', 'הקש על „כתוביות”.', 'הקש על האפשרות להשתמש בהתאמה הטובה ביותר. המספר ליד האפשרות מציין לכמה פרקים נמצאה התאמה.'] } },
  { id: 'video-subtitles', topic: 'subtitles', icon: 'subtitles', needs: 'videoSites', title: "שמור את הכתוביות של הסרטון עצמו", body: "הפעל \"שמור כתוביות\" באפשרויות ההורדה ובחר שפות. כל אחת נשמרת כקובץ נפרד לצד הסרטון.", where: "כרטיס וידאו ‹ עוד אפשרויות ‹ כתוביות", action: { label: 'הצגת השלבים', steps: ['שתף קישור לווידאו והקש על „אפשרויות נוספות”.', 'הפעל את „שמור כתוביות”.', 'בחר את השפות הרצויות.', 'הקש על „הורדה”.'] } },
  { id: 'opensubtitles', topic: 'subtitles', icon: 'subtitles', title: "הוסף OpenSubtitles", body: "הוסף מפתח חינמי מ-opensubtitles.com ו-Maglev יוכל לחפש גם בספרייה שלו. הוא מתאים סרטון שהסתיים לפי התוכן שלו, לא רק לפי השם.", where: "הגדרות ‹ כתוביות ‹ OpenSubtitles", action: { label: 'פתיחת הגדרות OpenSubtitles', route: '/settings/opensubtitles', focus: 'opensubtitles-enabled' } },

  // Downloads
  { id: 'swipe-row', topic: 'downloads', icon: 'forward', title: "החלק הורדה", body: "החלק ימינה להשהיה או לחידוש, שמאלה להסרה מהרשימה. הקבצים נשמרים.", where: "הגדרות ‹ מראה ‹ החלק להשהיה או להסרה", action: { label: 'הצגת השלבים', steps: ['החלק הורדה ימינה כדי להשהות אותה או להמשיך אותה.', 'החלק שמאלה כדי להסיר אותה מהרשימה.'], route: '/settings/interface', focus: 'appearance-swipe-actions', routeLabel: 'פתיחת הגדרות מראה' } },
  { id: 'limit-one', topic: 'downloads', icon: 'speed-limit', title: "הגבל הורדה אחת", body: "תן להורדה אחת מגבלת מהירות משלה, מהדף שלה.", where: "העברות ‹ פתח הורדה ‹ ⋮ ‹ מגבלת מהירות", action: { label: 'פתיחת ההעברות', route: '/' } },
  { id: 'files', topic: 'downloads', icon: 'file', title: "בחר קבצים ב-torrent", body: "הורד רק את הקבצים שאתה רוצה, ובחר אילו יבואו קודם.", where: "העברות ‹ פתח torrent ‹ קבצים", action: { label: 'פתיחת ההעברות', route: '/' } },
  { id: 'play', topic: 'downloads', icon: 'play', title: "נגן בזמן ההורדה", body: "התחל לצפות בסרטון לפני שההורדה מסתיימת. עובד עם torrents שיש בהם קובץ וידאו או שמע.", where: "העברות ‹ פתח torrent ‹ נגן", action: { label: 'פתיחת ההעברות', route: '/' } },
  { id: 'filter-files', topic: 'downloads', icon: 'filter', title: "סנן קבצים ב-torrent", body: "הקלד חלק משם בתיבת \"סנן קבצים\". \"הכול\" ו\"כלום\" פועלים אז רק על הקבצים שמתאימים. זה מופיע כשיש ב-torrent יותר מקובץ אחד.", where: "הוסף torrent, ולשונית הקבצים של torrent ‹ סנן קבצים", action: { label: 'פתיחת הוספת torrent', route: '/add-torrent' } },
  { id: 'select-these', topic: 'downloads', icon: 'select', title: "שנה הרבה קבצים בבת אחת", body: "בלשונית הקבצים, סנן לפי שם והקש \"בחר אותם\". \"ראשון\", \"רגיל\", \"דלג\" או \"הסר\" חלים אז על כל ההתאמות.", where: "העברות ‹ פתח torrent ‹ קבצים ‹ סנן קבצים ‹ בחר אותם", action: { label: 'הצגת השלבים', steps: ['פתח torrent במסך ההעברות והקש על „קבצים”.', 'הקלד חלק מהשם בשדה „סינון קבצים”.', 'הקש על „בחר באלה”.', 'בחר „בעדיפות ראשונה”, „רגיל”, „דלג” או „הסר”.'] } },
  { id: 'parts', topic: 'downloads', icon: 'pieces', title: "קישורים מהירים יותר בחלקים", body: "קישורים יורדים בכמה חלקים בבת אחת. בחר כמה.", where: "הגדרות ‹ הוספה וסיום ‹ חלקים להורדה", action: { label: 'שינוי מספר החלקים', route: '/settings/downloads', focus: 'downloads-parts' } },
  { id: 'retry', topic: 'downloads', icon: 'retry', title: "ניסיון חוזר מעצמו", body: "הורדה שנכשלת בגלל חיבור גרוע או שרת עמוס מנסה שוב בעצמה, עם הפסקה בין הניסיונות.", where: "הגדרות ‹ הוספה וסיום ‹ נסה שוב הורדות שנכשלו", action: { label: 'שינוי הגדרות ניסיון חוזר', route: '/settings/downloads', focus: 'downloads-retry' } },
  { id: 'move', topic: 'downloads', icon: 'move', title: "העבר הורדה שהסתיימה", body: "העבר את הקבצים של torrent לתיקייה אחרת.", where: "העברות ‹ פתח torrent ‹ ⋮ ‹ העבר ל…", action: { label: 'פתיחת ההעברות', route: '/' } },
  { id: 'change-link', topic: 'downloads', icon: 'link', title: "קישור הפסיק לעבוד?", body: "פתח את ההורדה והקש \"שנה\" ליד \"קישור\". הדבק קישור חדש, או השתמש ב\"מצא אותו בדף\".", where: "העברות ‹ פתח הורדה ‹ קישור ‹ שנה", action: { label: 'פתיחת ההעברות', route: '/' } },
  { id: 'debrid', topic: 'downloads', icon: 'cloud', title: "הורד דרך שירות debrid", body: "חבר TorBox, AllDebrid, Real-Debrid או Offcloud, ואז בחר \"ישיר\" או \"Debrid\" כשאתה מוסיף torrent. נדרשת תוכנית בתשלום באותו שירות. ניסיוני.", where: "הגדרות ‹ שירותי Debrid", action: { label: 'פתיחת הגדרות שירותי Debrid', route: '/settings/debrid', focus: 'debrid-services' } },
  { id: 'stream-mp4', topic: 'downloads', icon: 'file-video', title: "סטרימים נשמרים כ-MP4", body: "סטרים של וידאו נשמר עכשיו כקובץ MP4 שמתנגן ומשותף בכל מקום. האיכות נשארת זהה.", where: "דפדפן ‹ מצא סרטונים ‹ הורד", action: { label: 'פתיחת הדפדפן', route: '/browse' } },
  { id: 'slow-link', topic: 'downloads', icon: 'link', title: "איטי? נסה קישור אחר", body: "הורדה איטית או תקועה במשך 30 שניות מציעה \"איטי? נסה קישור אחר\". הקש עליה כדי להדביק קישור חדש. אם זה אותו קובץ, ההתקדמות נשמרת.", where: "העברות ‹ הורדה איטית ‹ איטי? נסה קישור אחר.", action: { label: 'פתיחת ההעברות', route: '/' } },
  { id: 'save-audio', topic: 'downloads', icon: 'file-audio', needs: 'videoSites', title: "שמור רק את הצליל", body: "בחר \"שמע\" באפשרויות ההורדה כדי לשמור רק את הצליל של סרטון. זה עובד גם באתרים שנותנים תמונה וצליל יחד.", where: "כרטיס וידאו ‹ עוד אפשרויות ‹ שמע", action: { label: 'הצגת השלבים', steps: ['שתף קישור לווידאו עם Maglev.', 'הקש על „אפשרויות נוספות”.', 'למעלה, בחר „שמע”.', 'הקש על „הורדה”.'] } },
  { id: 'audio-format', topic: 'downloads', icon: 'file-audio', needs: 'videoSites', title: "בחר פורמט שמע", body: "\"איכות הכי טובה\" היא ברירת המחדל. \"מקורי\" שומר את הקובץ של האתר. Opus הוא הצליל הטוב ביותר ביחס לגודל. M4A ו-MP3 מתנגנים בכל מקום.", where: "אפשרויות הורדה ‹ שמע ‹ פורמט", action: { label: 'הצגת השלבים', steps: ['שתף קישור לווידאו והקש על „אפשרויות נוספות”.', 'בחר „שמע”.', 'תחת „פורמט”, בחר „האיכות הטובה ביותר”, „מקורי”, Opus,‏ M4A או MP3.'], route: '/settings/video-sites', focus: 'video-sites-audio-format', routeLabel: 'פתיחת ברירת המחדל' } },
  { id: 'mp3', topic: 'downloads', icon: 'file-audio', needs: 'videoSites', title: "צור MP3", body: "בחר MP3, ואז \"משתנה\" או קצב בין 96 ל-320 kbps. Maglev מוסיף את השם, האמן והעטיפה. קצב גבוה ממקור ההקלטה יוצר קובץ גדול יותר, לא טוב יותר.", where: "אפשרויות הורדה ‹ שמע ‹ קצב סיביות של MP3", action: { label: 'פתיחת הגדרות קצב הסיביות של MP3', route: '/settings/video-sites', focus: 'video-sites-mp3-bitrate' } },
  { id: 'sort-by-type', topic: 'downloads', icon: 'sort', title: "מיין הורדות חדשות לפי סוג", body: "הורדות חדשות נכנסות לתיקייה לפי הסוג שלהן, כמו וידאו או מוזיקה. קבצים שכבר יש לך נשארים במקומם.", where: "הגדרות ‹ אחסון ‹ מיין לפי סוג", action: { label: 'פתיחת הגדרות אחסון', route: '/settings/storage', focus: 'storage-sort-by-type' } },
  { id: 'default-folder', topic: 'downloads', icon: 'folder', title: "חזרה לתיקיית ברירת המחדל", body: "בחרת תיקיית הורדה אחרת? \"השתמש בתיקיית ברירת המחדל\" חוזר לתיקייה ש-Maglev התחיל איתה.", where: "הגדרות ‹ אחסון ‹ השתמש בתיקיית ברירת המחדל", action: { label: 'פתיחת הגדרות אחסון', route: '/settings/storage', focus: 'storage-default' } },
  { id: 'sign-in', topic: 'downloads', icon: 'lock', needs: 'videoSites', title: "סרטון שצריך את החשבון שלך", body: "Maglev מודיע לך כשסרטון צריך את החשבון שלך. היכנס לאתר הזה בדפדפן של Maglev ונסה שוב. הוא משתמש בחשבון שלך רק לאתר הזה. אפשר להפסיק בכל עת.", where: "הגדרות ‹ אתרי וידאו ‹ אתרים שמשתמשים בחשבון שלך", action: { label: 'פתיחת רשימת האתרים שמשתמשים בחשבון שלך', route: '/settings/video-sites', focus: 'video-sites-sign-in' } },
  { id: 'cookies-file', topic: 'downloads', icon: 'file-doc', needs: 'videoSites', title: "אתר שלא נותן לך להיכנס", body: "הבא את ההתחברות שלך ממחשב כקובץ cookies. Maglev שומר אותו מוצפן בטלפון ולעולם לא מגבה אותו.", where: "הגדרות ‹ אתרי וידאו ‹ אתרים שמשתמשים בחשבון שלך ‹ ייבא קובץ cookies", action: { label: 'הצגת השלבים', steps: ['במחשב, היכנס לאתר דרך Chrome או Firefox.', 'השתמש בתוסף דפדפן ששומר קובץ cookies.txt.', 'העבר את הקובץ לטלפון והקש כאן על „ייבוא”.'], route: '/settings/video-sites-sign-in', focus: 'video-sites-sign-in-other', routeLabel: 'פתיחת מסך הייבוא' } },
  { id: 'fresh-link', topic: 'downloads', icon: 'retry', needs: 'videoSites', title: "קבל קישור חדש", body: "כשאתר מסרב לקישור וידאו, Maglev מבקש קורא וידאו חדש יותר או קישור חדש, ואז מנסה שוב. ניסיוני: חלק מהאתרים עלולים להיכשל.", where: "העברות ‹ ההורדה המסומנת \"אתרי וידאו צריכים עדכון\" או \"הקישור פג תוקף\"", action: { label: 'פתיחת ההעברות', route: '/' } },

  // Data and battery
  { id: 'wifi-only', topic: 'data', icon: 'wifi', title: "Wi-Fi בלבד", body: 'Downloads pause on mobile data and continue on Wi-Fi.', where: "הגדרות ‹ רשת ‹ Wi-Fi בלבד", action: { label: 'Open Network', route: '/settings/network', focus: 'network-wifi-only' } },
  { id: 'boost', topic: 'data', icon: 'bandwidth', title: "מצב Boost: Wi-Fi ונתונים סלולריים", body: "מצב Boost משתמש ב-Wi-Fi ובנתונים סלולריים יחד להורדות מהירות יותר. הוא נעצר במגבלת הנתונים הסלולריים שקבעת. כבה את המגבלה אם יש לך חבילת גלישה ללא הגבלה. זה צורך יותר סוללה.", where: "הגדרות ‹ מהירות ושיתוף ‹ מצב Boost", action: { label: 'פתיחת הגדרות מהירות ושיתוף', route: '/settings/speed', focus: 'speed-boost' } },
  { id: 'night', topic: 'data', icon: 'schedule', title: "הורד בלילה", body: "קבע את השעות שלך, והורדות נעצרות מחוץ להן. הגדרה מוכנה ללילה היא 01:00 עד 07:00.", where: "הגדרות ‹ תזמון ‹ הורד רק בלילה", action: { label: 'פתיחת הגדרות תזמון', route: '/settings/scheduling', focus: 'scheduling-night' } },
  { id: 'battery', topic: 'data', icon: 'power', title: "חסוך סוללה", body: "הורד רק בזמן טעינה, או עצור כשהסוללה נמוכה.", where: "הגדרות ‹ חשמל", action: { label: 'פתיחת הגדרות צריכת חשמל', route: '/settings/power', focus: 'power-charging-only' } },
  { id: 'vpn', topic: 'data', icon: 'lock', title: "רק דרך VPN", body: "הורדות ממתינות עד ש-VPN מחובר.", where: "הגדרות ‹ רשת ‹ הורד רק דרך VPN", action: { label: 'פתיחת הגדרות רשת', route: '/settings/network', focus: 'network-vpn-only' } },

  // Around the phone
  { id: 'quick-tile', topic: 'phone', icon: 'settings', title: "אריח הגדרות מהירות", body: "השהה או חדש את כל ההורדות מההגדרות המהירות של הטלפון שלך.", where: "ההגדרות המהירות של הטלפון ‹ אריח Maglev", action: { label: 'הצגת השלבים', steps: ['החלק מטה מראש המסך כדי לפתוח את ההגדרות המהירות.', 'פתח את עורך האריחים (בדרך כלל דרך סמל העיפרון או כפתור „עריכה”).', 'גרור את אריח Maglev לאזור האריחים הפעילים.'] } },
  { id: 'status-bar', topic: 'phone', icon: 'bell', title: "התקדמות בשורת המצב", body: "ראה איך הורדה מתקדמת בלי לפתוח את Maglev.", where: "הגדרות ‹ התראות ‹ התקדמות חיה בשורת המצב", action: { label: 'פתיחת הגדרות התראות', route: '/settings/notifications', focus: 'notifications-progress' } },
  { id: 'stats', topic: 'phone', icon: 'grid', title: "ההורדות שלך כעיר", body: "Stats מצייר עיר פיקסלים ממה שהורדת. כל בניין הוא יום בשבוע או בחודש, או שבוע בתצוגת השנה.", where: "הגדרות ‹ אפליקציה ‹ Stats", action: { label: 'פתיחת הסטטיסטיקות', route: '/stats' } },
  { id: 'backup', topic: 'phone', icon: 'upload', title: "גבה את ההגדרות שלך", body: "הגדרות, סימניות, פידים, לוח זמנים ורשימות ה-torrents וההורדות שלך בקובץ אחד. קבצים שהורדו, היסטוריית גלישה, היסטוריית צ'אט ומפתחות API אינם כלולים.", where: "הגדרות ‹ גיבוי ושחזור ‹ ייצא גיבוי", action: { label: 'פתיחת הגדרות גיבוי', route: '/settings/backup', focus: 'backup-export' } },
  { id: 'assistant', topic: 'phone', icon: 'assistant', title: "שאל את העוזר", body: "הוא יכול לחפש torrent ולהציע אחד. אתה מקיש כדי להוסיף אותו. ניסיוני, כבוי עד שתפעיל אותו. אתה צריך מפתח משלך מספק AI, וחלק מהספקים גובים תשלום.", where: "הגדרות ‹ עוזר", action: { label: 'פתיחת הגדרות העוזר', route: '/settings/assistant', focus: 'assistant-enable' } },
  { id: 'updates', topic: 'phone', icon: 'download', title: "עדכונים בתוך Maglev", body: "Maglev יכול לבדוק עדכונים בעצמו ומציע עדכון רק כשמידע העדכון החתום שלו תקין. אפשר גם לבדוק בכל עת.", where: "הגדרות ‹ עדכונים ‹ בדוק אוטומטית", action: { label: 'פתיחת מסך העדכונים', route: '/settings/updates', focus: 'updates-auto-check' } },
  { id: 'support', topic: 'phone', icon: 'heart', title: "תמוך ב-Maglev", body: "שורה אחת מפרטת את הדרכים לתמוך באפליקציה. Maglev חינמי וללא פרסומות.", where: "הגדרות ‹ אודות ‹ תמוך ב-Maglev", action: { label: 'פתיחת מסך אודות', route: '/settings/about', focus: 'about-support-maglev' } },
];
