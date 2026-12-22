import { sizeLabel } from './format.ts';

/**
 * One voice for notices, banners and empty states. Every string a notice, banner or empty state
 * shows lives here, grouped by screen, so scripts/test-copy-voice.js can lint them all.
 * (Native error messages, assistant output and the assistant system prompt are out of scope.)
 *
 * Voice
 *   - Plain, calm, second person. Sentence case. No "!", "Successfully", "Oops", "Uh oh",
 *     "Error:", emoji, ALL CAPS words (acronyms such as VPN, URL, RSS are fine) or ellipses.
 *   - Contractions: "Couldn't", "Can't". Never "Could not", "Cannot", "Please", or a sentence that starts "Unable to" or "Failed to".
 *
 * Notices (toasts)
 *   - Say what happened in the past tense, or what is true now. At most 12 words. Ends with a period.
 *   - An error names the cause in plain words. When the user can do something, the notice carries an
 *     action (Undo, Retry, Open settings), matching AGENTS.md rule 8 (errors) and components/detail/errorActions.ts.
 *     Do not repeat that mapping here.
 *
 * Banners
 *   - A title of at most 8 words with no period, then an optional body of at most 16 words that ends
 *     with a period. At most one action.
 *
 * Empty states
 *   - A title saying what is empty: at most 5 words, no period.
 *   - One line saying how to fill it: at most 16 words, ends with a period.
 *   - At most one primary action. The same structure on every screen.
 *   - A body that comes from the engine at run time (an error message) is passed in by the screen.
 *
 * Glossary: the same word for the same thing everywhere.
 *   - transfer: any item in the Transfers list. The tab, filters and bulk actions say "transfers".
 *   - torrent: an item added from a magnet link or a .torrent file ("Add torrent", the torrent screen).
 *   - download: an item added from a web link ("Add download"), and the act of downloading.
 *   - magnet link: never "magnet URL". folder: never "directory" or "path".
 *   - source: a place Search looks in. Never "provider" or "indexer" on screen.
 *   Known outliers left alone because they come from outside this file: native error messages
 *   ("already in your list") and the assistant ("Already in your downloads").
 */

export const glossary = {
  transfer: { use: 'transfer', avoid: [/\byour list\b/i, /\bqueue item\b/i] },
  torrent: { use: 'torrent', avoid: [/\btorrent url\b/i] },
  magnet: { use: 'magnet link', avoid: [/\bmagnet url\b/i] },
  folder: { use: 'folder', avoid: [/\bdirectory\b/i, /\bfile path\b/i] },
  source: { use: 'source', avoid: [/\bprovider\b/i, /\bindexer\b/i] },
} as const;

/** Words that may be written in capitals. */
export const ACRONYMS = ['VPN', 'URL', 'RSS', 'SD', 'DHT', 'IP', 'ID', 'USB', 'UI', 'OK', 'API', 'VLC', 'HTTP', 'HTTPS', 'UPnP'] as const;

/** Capitalised words that may appear mid-sentence. */
export const PROPER_WORDS = ['Maglev', "Maglev's", 'Android', 'Transfers', 'Wi-Fi', 'Atom', 'Settings', 'Search', 'Feeds', 'Undo', 'Retry', 'Install', 'Remove'] as const;

const toName = (s: string | number) => String(s);

// ---------------------------------------------------------------------------------------------
// Notices
// ---------------------------------------------------------------------------------------------
const bulkLabels: Readonly<Record<string, string>> = Object.freeze({
  Paused: 'השהיה', Resumed: 'המשך', Deleted: 'מחיקה',
  pause: 'השהיה', resume: 'המשך', delete: 'מחיקה',
});
const bulkActionText = (verb: string | number) => Object.prototype.hasOwnProperty.call(bulkLabels, verb) ? bulkLabels[String(verb)] : toName(verb);

export const notices = {
  statsForgotten: "היסטוריית הסטטיסטיקות נמחקה.",
  statsForgetFailed: "לא ניתן היה למחוק את היסטוריית הסטטיסטיקות. נסה שוב.",
  statsTicketFailed: "לא ניתן היה לשתף את הכרטיס. נסה שוב.",
  /** Used by more than one screen. */
  common: {
    retryFailed: "לא ניתן היה לנסות שוב.",
  },
  /** Inline errors set by a screen and shown in a banner or sheet. */
  inline: {
    notTorrentFile: "זה לא קובץ torrent.",
    openFileFailed: "לא ניתן לפתוח את הקובץ.",
    clipboardEmpty: "הלוח ריק.",
    clipboardNoLink: "What you copied isn't a link.",
    startDownloadFailed: "לא ניתן היה להתחיל את ההורדה.",
    folderPickerFailed: "לא ניתן היה לפתוח את בוחר התיקיות. נסה שוב.",
    defaultFolderFailed: "Couldn't reset the download folder. Try again.",
    folderNotDirect: "Maglev לא יכול לשמור ישירות בתיקייה הזו. בחר תיקייה אחרת.",
    storageRefused: "הגישה לאחסון נדחתה. הקבצים נשמרים באחסון האפליקציה במקום.",
    readFileFailed: "לא ניתן היה לקרוא את הקובץ. בחר קובץ אחר.",
    removeTorrentFailed: "לא ניתן היה להסיר את ה-torrent. נסה שוב.",
    shareFailed: "לא ניתן היה לשתף. נסה שוב.",
    resumeFailed: "לא ניתן היה להמשיך את ה-torrent.",
    streamFailed: "לא ניתן היה להתחיל את הסטרים.",
    noPlayer: "לא נמצא נגן וידאו. התקן VLC או נגן אחר.",
    readInfoFailed: "לא ניתן היה לקרוא את פרטי ה-torrent.",
    apiKeyFailed: "לא ניתן היה לשמור את מפתח ה-API במכשיר. נסה שוב.",
  },
  /** context/EngineContext.tsx */
  engine: {
    removed: (name: string | number) => `Removed ${toName(name)}.`,
    removedMany: (count: string | number) => `Removed ${toName(count)} העברות הוסרו.`,
    removeFailed: (name: string | number) => `לא ניתן היה להסיר את ${toName(name)}. נסה שוב.`,
    removeFailedMany: (count: string | number) => `לא ניתן היה להסיר ${toName(count)} העברות. נסה שוב.`,
    /** A finished file couldn't be moved into the chosen folder (deleted, say). It stays in app storage. */
    copyFailed: "לא ניתן לשמור בתיקייה שלך.",
    pauseFailed: (label: string | number) => `לא ניתן היה להשהות את ${toName(label)}. נסה שוב.`,
    resumeFailed: (label: string | number) => `לא ניתן היה להמשיך את ${toName(label)}. נסה שוב.`,
    pauseAllFailed: "לא ניתן היה להשהות הכול. נסה שוב.",
    resumeAllFailed: "לא ניתן היה להמשיך הכול. נסה שוב.",
    /** A resume the engine held as Storage full because the room for what is left isn't there. */
    resumeNoSpace: "אין מספיק מקום להמשך. פנה מקום.",
    /** A Retry the engine held as Storage full the same way. */
    retryNoSpace: "אין מספיק מקום לניסיון חוזר. פנה מקום.",
    /** Held the same way, but it alone would fit: the downloads already writing on that storage take the room. */
    resumeNoSpaceOthers: "הורדות אחרות צריכות את המקום הזה. השהה אחת מהן או פנה מקום.",
    downloadActionFailed: (verb: string | number) => `לא ניתן היה לבצע את הפעולה ${bulkActionText(verb)}. נסה שוב.`,
  },
  /** Multi-select actions on Transfers. */
  bulk: {
    someFailed: (done: string | number, failed: string | number, verb: string | number) =>
      `${bulkActionText(verb)}: ${toName(done)} הצליחו, ${toName(failed)} נכשלו.`,
    allFailed: (failed: string | number, verb: string | number) => `הפעולה ${bulkActionText(verb)} נכשלה עבור ${toName(failed)}.`,
  },
  browser: {
    popup: "חלון קופץ נחסם.",
    scheme: 'Blocked a link that opens another app.',
    permission: "בקשה לגישה למצלמה, למיקרופון או למיקום נחסמה.",
    drm: "הסרטון הזה מוגן. Maglev לא יכול לשמור אותו.",
    blob: "הנגן הזה משדר בצורה ש-Maglev לא יכול לשמור.",
    /** Copying a file the page built itself (a Download or Export button). */
    fileBusy: "מקבל את הקובץ מהדף.",
    fileFailed: "לא ניתן היה לשמור את הקובץ הזה מהדף.",
    fileTooBig: "הקובץ גדול מדי לשמירה מדף.",
    fileNoSpace: "אין מספיק מקום לשמור את הקובץ.",
    linkCopied: "הקישור הועתק.",
    linkCopyFailed: "לא ניתן היה להעתיק את הקישור.",
    addedToTransfers: "נוסף להעברות.",
    /** The summary after a batch. `duplicate` is files already in Transfers. `queued`: the batch was added with Add to queue. */
    batchDone: (added: string | number, duplicate: string | number, failed: string | number, queued = false) => {
      const a = Number(added);
      const d = Number(duplicate);
      const f = Number(failed);
      if (a === 0 && d === 0) return `לא ניתן היה להוסיף ${f} ${f === 1 ? 'קובץ' : 'קבצים'}.`;
      return [a > 0 ? (queued ? `Added ${a} to queue.` : `נוספו ${a}.`) : '', d > 0 ? `${d} כבר בהעברות.` : '', f > 0 ? `${f} נכשלו.` : ''].filter(Boolean).join(' ');
    },
    adsAllowed: (site: string | number) => `החסימה כבויה ב-${toName(site)}.`,
    adsBlocked: (site: string | number) => `החסימה פועלת ב-${toName(site)}.`,
    listAddressAdded: "כתובת הרשימה נוספה.",
    dataCleared: "נתוני הגלישה נמחקו.",
    dataClearFailed: "לא ניתן היה למחוק את נתוני הגלישה.",
    historyCleared: "ההיסטוריה נמחקה.",
    historyClearFailed: "לא ניתן היה למחוק את ההיסטוריה.",
    historyRemoved: "הוסר מההיסטוריה.",
    historyHostRemoved: (count: string | number, host: string | number) =>
      `Removed ${toName(count)} ${Number(count) === 1 ? 'דף' : 'דפים'} הוסרו מ-${toName(host)}.`,
    historyRemoveFailed: "לא ניתן היה להסיר את הדף.",
    historyRestoreFailed: "לא ניתן היה להחזיר אותו.",
    /** Filter list update errors, keyed by the native error code. Blocking always keeps the lists in use. */
    listError: {
      BLOCKED: "נחסם על ידי הגדרות הרשת שלך.",
      INVALID_STATE: "החסימה עסוקה. נסה שוב בעוד רגע.",
      NO_WEBVIEW: "הדפדפן לא יכול להיפתח במכשיר הזה, ולכן לא נעשה שימוש ברשימות שלו.",
      OTHER: "לא ניתן היה לעדכן את הרשימות. החסימה ממשיכה להשתמש בעותקים שבטלפון.",
    },
  },
  addDownload: {
    duplicate: "הקישור הזה כבר בהעברות.",
    /** Shown on Add a link above the name of the finished download that has the same link. */
    alreadyDownloaded: "כבר הורדת את זה.",
  },
  addTorrent: {
    addedWaiting: "נוסף. אפשר לבחור קבצים אחרי שהפרטים יגיעו.",
    addFailed: "משהו השתבש. נסה שוב.",
  },
  detail: {
    keepOneFile: "השאר לפחות קובץ אחד.",
    skippedSome: (n: number | string) => `Skipped ${n} ${Number(n) === 1 ? 'קובץ דולג' : 'קבצים דולגו'}. אי אפשר לדלג על קבצים שהסתיימו. השתמש ב"הסר".`,
    finishedCantSkip: "אי אפשר לדלג על קבצים שהסתיימו. השתמש ב\"הסר\" כדי למחוק אותם.",
    priorityFailed: "לא ניתן היה לשנות את עדיפות הקובץ.",
    lookingForPeers: "מחפש עוד peers.",
    retryIn: (seconds: string | number) => `נסה שוב בעוד ${toName(seconds)} שנ'.`,
    peersFailed: "לא ניתן היה לבקש עוד peers.",
    magnetCopied: "קישור magnet הועתק.",
    magnetCopyFailed: "לא ניתן היה להעתיק את קישור ה-magnet.",
    magnetShareFailed: "לא ניתן היה לשתף את קישור ה-magnet.",
    torrentSaveFailed: "לא ניתן היה לשמור את קובץ ה-torrent.",
    limitFailed: "לא ניתן היה לשנות את מגבלת המהירות.",
    stopWhenDoneFailed: "לא ניתן היה לשנות את השיתוף של ה-torrent הזה.",
    moving: "מעביר קבצים.",
    checking: "בודק קבצים.",
    openFolderFailed: "לא ניתן היה לפתוח את התיקייה.",
    stateFailed: "לא ניתן היה לשנות את מצב ה-torrent.",
    resumedToStream: "חודש כדי לצפות בסטרים.",
  },
  storage: {
    folderUpdated: 'Download folder updated.',
    defaultFolderRestored: 'Using the default download folder.',
  },
} as const;

// ---------------------------------------------------------------------------------------------
// Banners (inline notices with a title, an optional body and at most one action)
// ---------------------------------------------------------------------------------------------
export const banners = {
  settings: {
    notificationsOff: { title: "ההתראות כבויות", body: "ההורדות עלולות להיעצר ברקע." },
    batteryRestricted: { title: "מגבלות סוללה עלולות לעצור הורדות" },
    legacyStorageDenied: { title: "הגישה לאחסון נדחתה", body: "הקבצים נשמרים באחסון האפליקציה במקום." },
  },
  storage: {
    folderAccessLost: { title: "הגישה לתיקייה אבדה", body: "Maglev כבר לא יכול לכתוב בתיקייה שבחרת." },
    appStorageFallback: { title: "הקבצים נשמרים באחסון האפליקציה", body: "בחר תיקייה שבה תוכל לראות את ההורדות במנהל הקבצים." },
  },
  browser: {
    installer: { title: "זה מתקין אפליקציות", body: "הורד אותו רק אם אתה סומך על האתר." },
    sslRefused: { title: "לא ניתן היה לפתוח את הדף בצורה מאובטחת", body: "התעודה של האתר לא מהימנה, ולכן Maglev עצר." },
    localRefused: { title: "מכשיר ברשת שלך נחסם", body: "דפים לא יכולים לשלוח אותך לשם. הקלד את הכתובת בעצמך אם אתה סומך עליה." },
    streamProtected: { title: "הסרטון הזה מוגן" },
    streamLive: { title: "זה שידור חי" },
    streamUnsupported: { title: "Maglev לא יכול לשמור סוג סטרים כזה" },
    streamFailed: { title: "לא ניתן היה לקרוא את הסטרים" },
  },
  addDownload: {
    notEnoughSpace: { title: "אין מספיק מקום", body: "פנה מקום באחסון ונסה שוב." },
  },
  addTorrent: {
    addFailed: { title: "לא ניתן היה להוסיף את ה-torrent" },
  },
  feeds: {
    loadFailed: (name: string | number) => ({ title: `לא ניתן היה לטעון את ${toName(name)}` }),
  },
  transfers: {
    magnetInClipboard: { title: "להוסיף את קישור ה-magnet שהעתקת?" },
    torrentLinkInClipboard: { title: "להוסיף את קישור ה-torrent שהעתקת?" },
    linkInClipboard: { title: "להוסיף את הקישור שהעתקת?" },
  },
  detail: {
    updatesPaused: { title: "העדכונים מושהים" },
    // A magnet that has found no one to ask for its file list after a couple of minutes.
    noMetadata: {
      title: "אף אחד עוד לא שלח את רשימת הקבצים",
      body: "חלק מהרישומים כבר לא משותפים. הדף של האתר או קובץ ה-torrent עדיין עשויים לעבוד.",
      openPage: "פתח דף",
      tryTorrent: "נסה את קובץ ה-torrent",
    },
    torrentProblem: { title: "יש בעיה ב-torrent הזה" },
    deleteFailed: { title: "לא ניתן היה למחוק" },
    removeFailed: { title: "לא ניתן היה להסיר" },
    shareFailed: { title: "לא ניתן היה לשתף" },
    actionFailed: { title: "לא ניתן היה לבצע את זה" },
    moveFailed: { title: "לא ניתן היה להעביר" },
  },
  sources: {
    unsafe: { title: "מקור לא בטוח" },
  },
} as const;

// ---------------------------------------------------------------------------------------------
// Empty states: a title (what is empty) and a body (how to fill it)
// ---------------------------------------------------------------------------------------------
/** Prompt shown when switched-off sources could have answered. */
export const SEARCH_TURN_ON_MORE = "הפעל עוד מקורות";
/** The button on the idle Search screen that opens Settings → Search sources. */
export const SEARCH_ADD_SOURCES = "הוסף מקורות";
export const offSourcesSentence = (k: number): string => (k === 1 ? "עוד מקור אחד כבוי." : `${k} מקורות נוספים כבויים.`);

export const empty = {
  settingsFeedRules: { title: 'No rules yet', body: 'A rule picks which new items to download.' },
  settingsFeedRulesNoFeeds: { title: 'No feeds followed', body: 'Add a feed in Feeds first, then make a rule here.' },
  settingsScheduleRules: { title: 'No rules yet', body: 'Add one to pause or limit speed at certain times.' },
  settingsSourcesNoneOn: { title: 'No sources on', body: 'Turn on a source below.' },
  settingsSourcesNoneCover: (category: string) => ({ title: 'Nothing covers this', body: `No source that's on covers ${category}.` }),
  statsCargo: { title: "שום דבר לא הסתיים כאן", body: "הורדות שהסתיימו בטווח הזה יופיעו כאן, לפי המקור שלהן." },
  statsSites: { title: "אין אתרים עדיין", body: "הורדות מאתרי וידאו, מקישורים ומהדפדפן מציגות כאן את האתר שלהן. ל-torrents אין." },
  statsQuality: { title: "אין הורדות מאתרים עדיין", body: "בחר איכות כשאתה מוריד מאתר וידאו והיא תופיע כאן." },
  statsSpeed: { title: "אין מספיק הורדות עדיין", body: "אחרי 5 הורדות שהסתיימו, היום והשעה העמוסים שלך יופיעו כאן." },
  statsBlocker: { title: "שום דבר לא נחסם עדיין", body: "פתח דף בדפדפן ופרסומות ומעקבים שנחסמו יופיעו כאן." },
  statsStreak: { title: "אין רצף עדיין", body: "סיים הורדה היום כדי להתחיל רצף." },
  statsAll: { title: "שום דבר לא הורד עדיין", body: "הורד משהו והבניין הראשון שלך יופיע כאן." },
  transfers: {
    none: { title: "אין הורדות פעילות", body: "הדבק קישור לסרטון, לקובץ, ל-magnet או ל-torrent, או חפש מה להוריד." },
    /** Under the finder tiles: the Share route, which the screen's buttons don't cover. */
    shareHint: "באפליקציה אחרת, הקש על \"שתף\" ואז על Maglev.",
    noMatch: { title: "אין העברות שמתאימות", body: "נסה חיפוש אחר." },
    noneInFilter: (filter: string | number) => ({
      title: `No ${toName(filter).toLowerCase()} transfers`,
      body: "בחר מסנן אחר כדי לראות עוד.",
    }),
  },
  search: {
    unavailable: { title: "החיפוש לא זמין כרגע", body: "בדוק את החיבור ונסה שוב." },
    noSource: { title: "אין מקור לקטגוריה הזאת", body: "הפעל מקור שמחפש בה." },
    /** Every source is off, so no category (including All) can be searched. */
    noneOn: { title: "אין מקורות פעילים", body: "הפעל מקור ב\"הגדרות ← מקורות חיפוש\"." },
    /** `canAdd`: some source is still off and can be turned on, so the body points at the Add sources button. */
    idle: (sources: number | string, canAdd = false) => ({
      title: `חפש ב-${toName(sources)} ${Number(sources) === 1 ? 'מקור' : 'מקורות'} בבת אחת`,
      body: canAdd ? "הוסף מקורות כדי להרחיב את התוצאות. לחץ על תיבת החיפוש לחיפושים אחרונים." : "הקש על התיבה כדי לראות חיפושים אחרונים.",
    }),
    noAnswer: { title: "אף מקור לא ענה", body: "בדוק את החיבור או נסה מקורות אחרים." },
    /** `off`: the sources that are switched off and could have answered. */
    noResults: (query: string | number, off = 0) => ({
      title: "אין תוצאות",
      body: `שום דבר לא תואם ל-"${toName(query)}". נסה פחות מילים או קטגוריה אחרת.${off > 0 ? ` ${offSourcesSentence(off)}` : ''}`,
    }),
  },
  feeds: {
    none: { title: "אין פידים עדיין", body: "עקוב אחרי פיד כדי לראות כאן מהדורות חדשות." },
    nothingNew: { title: "אין חדש עדיין", body: "משוך למטה כדי לבדוק אם יש מהדורות חדשות." },
  },
  addTorrent: {
    noFiles: { title: "אין קבצים ברשימה", body: "ל-torrent הזה אין קבצים לבחירה." },
    noMatchingFiles: { title: "אין קבצים תואמים", body: "נסה חיפוש אחר או נקה את המסנן." },
    duplicate: { title: "כבר בהעברות", body: "ה-torrent הזה כבר נוסף." },
    timedOut: { title: "לא נמצא מידע על ה-torrent" },
    timedOutMagnet: "אף peer לא ענה בזמן. נסה שוב, או הוסף בכל זאת ו-Maglev ימשיך לחפש.",
    timedOutFile: "אף peer לא ענה בזמן.",
    readFailed: { title: "קריאת ה-torrent נכשלה" },
    /** A .torrent another app handed over could not be read (Android only shares it for a moment): the picker is the way out. */
    fileUnreadable: { title: "קריאת הקובץ נכשלה", body: "בחר אותו שוב." },
  },
  addDownload: {
    waitingForNetwork: { title: "ממתין ל-Wi-Fi" },
    deviceOnNetwork: { title: "מכשיר ברשת שלך" },
    badLink: { title: "לא ניתן היה להשתמש בקישור" },
  },
  detail: {
    notFound: { title: "ה-torrent לא נמצא", body: "ייתכן שהוא הוסר." },
    /** The page of a link download whose id is not in the list (removed, or a stale link). */
    downloadNotFound: { title: "ההורדה לא נמצאה", body: "ייתכן שהיא הוסרה." },
    loadFailed: { title: "טעינת ה-torrent נכשלה" },
    noFiles: { title: "אין קבצים עדיין", body: "מידע על הקבצים יופיע כשה-torrent יקבל את המטא-דאטה שלו." },
    noMatchingFiles: { title: "אין קבצים תואמים", body: "נסה חיפוש אחר או נקה את המסנן." },
    peersUnavailable: (connected: string | number) => ({
      title: "פרטי ה-peers עדיין לא זמינים",
      body: `${toName(connected)} מחוברים. הרשימה תתמלא בקרוב.`,
    }),
    noPeers: { title: "אין peers מחוברים", body: "רשימת ה-peers מופיעה כשה-torrent פועל." },
    noTrackers: { title: "אין trackers", body: "אפשר למצוא peers גם בלי tracker. הוסף tracker כדי לחפש עוד." },  },
  browser: {
    start: { title: "שום דבר לא פתוח עדיין", body: "הקלד כתובת או חפש משהו למעלה." },
    crashed: { title: "הדף הפסיק לעבוד", body: "טען מחדש כדי לנסות שוב." },
    noFiles: { title: "לא נמצאו קבצים עדיין", body: "הפעל סרטון או פתח דף עם קבצים. Maglev מציג כאן את מה שהוא מוצא." },
    noAllowedSites: { title: "אין אתרים מורשים", body: "אתרים שבהם כיבית את החסימה יופיעו כאן." },
    historyEmpty: { title: "אין היסטוריה עדיין", body: "דפים שפתחת בדפדפן יופיעו כאן." },
    historyOff: { title: "ההיסטוריה כבויה", body: "הפעל אותה בהגדרות הדפדפן כדי לשמור את הדפים שפתחת." },
    historyNoneInRange: { title: "אין כאן כלום", body: "אין דפים בטווח הזמן הזה. לחץ שוב על הסינון כדי לראות הכול." },
    historyNoResults: { title: "אין התאמות", body: "נסה מילה אחרת או חלק מכתובת." },
    historyFailed: { title: "ההיסטוריה לא זמינה", body: "Maglev לא הצליח לפתוח אותה. נסה שוב." },
  },
  engineError: {
    title: "מנוע ההורדות לא הופעל",
  },
  /** utils/addErrorNotice.ts, app/add-torrent.tsx, app/engine-error.tsx */
  engineStopped: {
    title: "מנוע ההורדות נעצר",
    noReason: "לא ניתן היה להפעיל אותו שוב.",
  },
} as const;

/**
 * The Filter files box on Add torrent and on a torrent's Files tab, and the buttons that act on the files that match.
 * Short labels and button names, not sentences.
 */
/** Torrent page, Trackers tab: the count beside Add tracker, over the list. */
export const trackerListCopy = {
  count: (n: number) => (n === 1 ? "tracker אחד" : `${n} trackers`),
} as const;

export const addTorrentFilterCopy = {
  placeholder: "סנן קבצים",
  clear: "נקה את סינון הקבצים",
  label: "סנן קבצים לפי שם",
  clearButton: "נקה מסנן",
  match: "התאמה",
  matches: "התאמות",
  selectAllMatching: "בחר את כל הקבצים התואמים",
  selectAll: "בחר את כל הקבצים",
  deselectAllMatching: "בטל את בחירת כל הקבצים התואמים",
  deselectAll: "בטל את בחירת כל הקבצים",
  /** Files tab: starts selecting with every matching file ticked, so First, Normal, Skip or Remove act on them. */
  selectThese: "בחר אותם",
} as const;

/** The selection card on Add torrent: how many files are ticked and whether they fit on the phone. */
export const addTorrentSpaceCopy = {
  selected: (n: number, of: number) => `${n} מתוך ${of} נבחרו`,
  fits: (leaves: string, afterOthers: boolean) => `נכנס. נשארים ${leaves} פנויים${afterOthers ? ' אחרי שההורדות האחרות שלך יסתיימו' : ''}.`,
  tight: (leaves: string, afterOthers: boolean) => `נכנס בקושי. נשארים ${leaves} פנויים${afterOthers ? ' אחרי שההורדות האחרות שלך יסתיימו' : ''}.`,
  over: (over: string, othersUseRest: boolean) =>
    `${over}. בטל סימון של קבצים כדי שיכנסו.${othersUseRest ? ' ההורדות האחרות שלך תופסות את השאר.' : ''}`,
  picked: (size: string) => `${size} נבחרו`,
  roomFor: (size: string) => `יש מקום ל-${size}`,
  biggestFirst: "הגדולים קודם",
  biggestFirstHint: "בטל סימון של הקבצים הגדולים עד שהשאר ייכנסו",
  skipToFit: "בטל את הסימון הזה והכול ייכנס",
  stagingMaglev: "אחסון Maglev",
  stagingTarget: "תיקיית יעד",
  stagingFree: (size: string) => `${size} פנויים`,
  stagingNote: "הקבצים ממתינים באחסון Maglev לפני שהם עוברים, ולכן המקום שם נספר פעמיים.",
  barLabel: (picked: string, room: string, over: boolean) =>
    `${picked} נבחרו. יש מקום ל-${room}.${over ? ' חורג מהמקום.' : ''}`,
} as const;

/**
 * The "Not enough space" banner on the download sheets. The banner re-checks on its own (coming back to the app, every
 * few seconds while it shows); Check again does it at once.
 */
export const spaceCheckCopy = {
  checkAgain: "בדוק שוב",
  freeUp: "פנה מקום",
  /** Opens the download named in the body. */
  openHolder: "פתח אותו",
  /** The download holding the most space, and the rest when there are others. */
  holder: (name: string, more: string, others: number, othersMore: string) =>
    `נדרשים עוד ${more} עבור ${name}${others > 0 ? `, וגם ${others === 1 ? "הורדה נוספת אחת צריכה" : `${others} הורדות נוספות צריכות`} ${othersMore}` : ''}.`,
  /** Pausing it alone makes room: a link download the user paused holds no space. Shown only when it can be paused. */
  pauseToFit: "השהה את ההורדה הזאת כדי להוריד את זה קודם.",
} as const;

/** Labels for browser history: the screen, the suggestions, the clear sheet and its settings. */
/** The full-screen address surface while the address bar is being edited. */
export const addressCopy = {
  back: "חזרה",
  clear: "נקה",
  thisPage: "הדף הזה",
  copyLink: "העתק קישור",
  share: "שתף",
  edit: "ערוך כתובת",
  bookmarks: "סימניות",
  recent: "אחרונים",
  surfaceLabel: "הצעות לכתובת",
  searchFor: (engine: string, text: string) => `חפש ב-${engine} את ”${text}\u201d`,
  goTo: (address: string) => `עבור אל ${address}`,
  addMagnet: "הוסף את קישור ה-magnet הזה",
  copiedLink: "קישור שהעתקת",
  copiedMagnet: "קישור magnet שהעתקת",
  copiedText: "חפש טקסט שהעתקת",
  fill: (title: string) => `הצב את ${title} בשורת הכתובת`,
} as const;

export const historyCopy = {
  title: "היסטוריה",
  menuRow: "היסטוריה",
  searchPlaceholder: "חפש בהיסטוריה",
  searchLabel: "חפש בהיסטוריה",
  clear: "נקה היסטוריה",
  clearLabel: "נקה היסטוריה",
  /** Day headers always carry the full date; Today and Yesterday keep their name in front of it. */
  todayDate: (date: string) => `היום · ${date}`,
  yesterdayDate: (date: string) => `אתמול · ${date}`,
  /** "12 pages"; with more still to load the last day reads "100+ pages". */
  pageCount: (n: number, atLeast: boolean) => `${n}${atLeast ? '+' : ''} ${n === 1 && !atLeast ? "דף" : "דפים"}`,
  expandHint: "מציג את הדפים מהיום הזה",
  collapseHint: "מסתיר את הדפים מהיום הזה",
  rangesLabel: "עבור לטווח זמן",
  ranges: { today: "היום", yesterday: "אתמול", week: "7 הימים האחרונים", month: "החודש", older: "מוקדם יותר" },
  rowMenuLabel: (title: string | number) => `אפשרויות עבור ${title}`,
  remove: "הסר",
  removeHost: (host: string | number) => `הסר הכול מ-${host}`,
  loadMore: "טוען עוד",
  retry: "נסה שוב",
  suggestionsLabel: "הצעות מההיסטוריה",
  bookmarkHint: "סימנייה",
  /** The ⋮ sheet title: with a page open, and on a blank tab. */
  menuTitlePage: "הדף הזה",
  menuTitleBlank: "דפדפן",
  /** "Recent" on the new-tab page. */
  recent: { title: "אחרונים", label: "דפים אחרונים", seeAll: "הצג הכול", seeAllLabel: "הצג את כל ההיסטוריה" },
  settings: {
    section: "היסטוריה",
    private: "גלישה פרטית",
    privateSubtitle: 'היסטוריית הגלישה והלשוניות לא נשמרות. העוגיות נמחקות ביציאה. אחסון אתרים ועוגיות צד שלישי עשויים להישאר.',
    privateIndicator: "גלישה פרטית פועלת",
    keepSiteChoices: "שמור בחירות של חלונות קופצים ופרסומות מלשוניות פרטיות",
    keepSiteChoicesSubtitle:
      "כבוי: אתרים שהתרת או חסמת בלשונית פרטית חוזרים להיות כרגיל כשאתה יוצא מהגלישה הפרטית.",
    save: "שמור היסטוריה",
    saveSubtitle: "שומר את הדפים שפתחת בטלפון הזה.",
    savePrivateNote: "שום דבר לא נשמר כשהגלישה הפרטית מופעלת.",
    suggest: "הצע מההיסטוריה",
    suggestSubtitle: "מציג דפים תואמים בזמן שאתה מקליד כתובת.",
    suggestPrivateNote: "מוסתר כשהגלישה הפרטית מופעלת.",
    clearOnClose: "נקה היסטוריה כש-Maglev נסגר",
    open: "היסטוריה",
    clear: "נקה היסטוריה",
  },
  sheet: {
    rangeTitle: "נקה היסטוריה",
    rangeSubtitle: "מסיר דפים שפתחת בדפדפן.",
    dataTitle: "נקה נתוני גלישה",
    dataSubtitle: 'Signs you out of sites and resets site checks passed in Search.',
    ranges: { hour: "השעה האחרונה", today: "היום", week: "7 הימים האחרונים", all: "כל הזמנים" },
    history: "היסטוריה",
    cookies: "עוגיות ונתוני אתרים",
    cache: "מטמון",
    clear: "נקה",
    cancel: "ביטול",
    retry: "נסה שוב",
    clearing: "מנקה",
  },
} as const;

/** Labels for browser tabs, the link menu and pop-ups. */
/**
 * A phone with no working WebView (Chrome and Android System WebView both off or broken). Maglev's browser, its sign-in
 * and the Cloudflare check need one; downloads, torrents and video links don't.
 */
export const noWebView = {
  title: "הדפדפן לא יכול להיפתח",
  body:
    "הדפדפן של Maglev צריך Android System WebView או Chrome. הפעל אחד מהם בהגדרות האפליקציות וחזור לכאן. אם הדפדפן עדיין לא נפתח, סגור את Maglev מרשימת האפליקציות האחרונות ופתח אותו שוב. הורדות, torrents וקישורי וידאו עדיין עובדים.",
  openSettings: "פתח את הגדרות האפליקציות",
  back: "חזרה",
  /** A WebView part broke while no WebView was on: only a new start of Maglev brings the browser back. */
  restartBody:
    "הדפדפן של Maglev צריך Android System WebView או Chrome. הפעל אחד מהם בהגדרות האפליקציות ואז הפעל את Maglev מחדש.",
  /** The same, while downloads run: Maglev restarts itself only when nothing would be cut off. */
  restartBusyBody:
    "הדפדפן של Maglev צריך Android System WebView או Chrome. הפעל אחד מהם בהגדרות האפליקציות. אחר כך יש להפעיל מחדש את Maglev, ורק כשאין הורדה או שיתוף פעילים. השהה אותם ואז חזור לכאן.",
  restart: "הפעל את Maglev מחדש",
  restartFailed: "Maglev לא הצליח להפעיל את עצמו מחדש. סגור אותו מרשימת האפליקציות האחרונות ופתח אותו שוב.",
  solver:
    "הבדיקה צריכה Android System WebView או Chrome. הפעל אחד מהם וחזור לכאן. אם הדפדפן עדיין לא נפתח, סגור את Maglev מרשימת האפליקציות האחרונות ופתח אותו שוב.",
};

export const browserTabs = {
  tabButtonLabel: (count: number | string) => `לשוניות, ${count} פתוחות`,
  /** Shown in the tab button above 99. */
  tabButtonMany: ':D',
  switcher: {
    title: "לשוניות",
    newTab: "לשונית חדשה",
    menuLabel: "אפשרויות לשוניות",
    closeAll: "סגור את כל הלשוניות",
    closeTabLabel: (title: string | number) => `סגור את ${title}`,
    blankTitle: "לשונית חדשה",
  },
  closedTab: "הלשונית נסגרה.",
  closedAll: "כל הלשוניות נסגרו.",
  undo: "בטל",
  capNotice: "יש לך 50 לשוניות פתוחות. סגור כמה כדי לפתוח עוד.",
  longPress: {
    openNewTab: "פתח בלשונית חדשה",
    openBackground: "פתח בלשונית ברקע",
    copyLink: "העתק קישור",
    downloadLink: "הורד קישור",
    shareLink: "שתף קישור",
    openImageNewTab: "פתח תמונה בלשונית חדשה",
    downloadImage: "הורד תמונה",
    copyImageLink: "העתק קישור לתמונה",
    shareImageLink: "שתף קישור לתמונה",
    addTorrent: "הוסף torrent",
  },
  openedInNewTab: "נפתח בלשונית חדשה.",
  switchTo: "עבור",
  popup: {
    windowTitle: "הדף הזה רוצה לפתוח חלון קופץ",
    redirectTitle: "הדף הזה רוצה להעביר אותך לאתר אחר",
    appTitle: "הקישור הזה רוצה לפתוח אפליקציה אחרת",
    open: "פתח",
    block: "חסום",
    alwaysAllow: (host: string | number) => `התר תמיד ב-${host}`,
    moreBlocked: (n: number | string) => `ועוד ${n} שנחסמו`,
    noApp: "אין אפליקציה שיכולה לפתוח את הקישור הזה.",
  },
  thisPage: {
    popupsRow: "חלונות קופצים",
    blockedOnPage: (n: number | string) => `${n} נחסמו בדף הזה`,
    clearSiteRow: "נקה את נתוני האתר הזה",
    clearSiteTitle: "לנקות את נתוני האתר הזה?",
    clearSiteBody: (host: string) => `תנותק מ-${host}.`,
    clearSiteAction: "נקה",
    clearSiteDone: "נתוני האתר נוקו",
  },
  settings: {
    section: "חלונות קופצים והפניות",
    ask: "שאל אותי",
    block: "חסום תמיד",
    allow: "התר תמיד",
    allowedSites: "אתרים שמותר להם לפתוח חלונות קופצים",
    remove: "הסר",
    darkPages: "דפים כהים",
    darkPagesSubtitle: "מכהה דפים שיש להם רק מראה בהיר, כש-Maglev במצב כהה.",
  },
  /** Tab groups (handbook/designs/tab-groups.md). */
  groups: {
    newGroup: "קבוצת כרטיסיות חדשה",
    editGroup: "ערוך קבוצה",
    nameLabel: "שם",
    namePlaceholder: "לא חובה",
    colourLabel: "צבע",
    create: "צור קבוצה",
    done: 'Done',
    count: (n: number) => (n === 1 ? "כרטיסייה אחת" : `${n} כרטיסיות`),
    unnamed: "קבוצה ללא שם",
    addToGroup: "הוסף כרטיסייה לקבוצה",
    newGroupRow: "קבוצה חדשה",
    removeFromGroup: "הסר מהקבוצה",
    closeTab: "סגור כרטיסייה",
    openInGroup: "פתח בכרטיסייה חדשה בקבוצה",
    newTabInGroup: "כרטיסייה חדשה בקבוצה",
    rename: "שנה שם",
    changeColour: "שנה צבע",
    ungroup: "פרק את הקבוצה",
    deleteGroup: "מחק קבוצה",
    menuLabel: "אפשרויות הקבוצה",
    tabMenuLabel: (title: string, at: number, of: number) => `Options for ${title}, ${at} of ${of}`,
    moveUp: "הזז למעלה",
    moveDown: "הזז למטה",
    deleted: (name: string) => (name ? `נמחקה הקבוצה ${name}.` : "הקבוצה נמחקה."),
    added: (name: string) => (name ? `נוסף אל ${name}.` : "נוסף לקבוצה."),
    openedInGroup: (name: string) => (name ? `נפתח ב- ${name}.` : "נפתח בקבוצה."),
    setting: "פתח קישורים בקבוצה הזאת",
    settingSubtitle: "כרטיסיות חדשות מכרטיסייה שבקבוצה יצטרפו אליה.",
    settingsSection: "לשוניות",
    colours: {
      blue: "כחול",
      purple: "סגול",
      pink: "ורוד",
      red: "אדום",
      orange: "כתום",
      yellow: "צהוב",
      green: "ירוק",
      cyan: "ציאן",
      grey: "אפור",
    },
    cardLabel: (name: string, n: number, colour: string) =>
      name ? `${name}, קבוצה, ${n === 1 ? "כרטיסייה אחת" : `${n} כרטיסיות`}, ${colour.toLowerCase()}` : `קבוצה, ${n === 1 ? "כרטיסייה אחת" : `${n} כרטיסיות`}, ${colour.toLowerCase()}`,
    deleteGroupLabel: (name: string) => (name ? `מחק את הקבוצה ${name}` : "מחק קבוצה"),
    colourDotLabel: (colour: string) => `צבע: ${colour.toLowerCase()}. שנה צבע`,
    titleLabel: (title: string) => `${title}. שנה את שם הקבוצה`,
    newTabInLabel: (name: string) => (name ? `כרטיסייה חדשה ב- ${name}` : "כרטיסייה חדשה בקבוצה"),
    stripGroupLabel: (name: string, n: number) => `${name ? `${name} קבוצה` : "קבוצה"}, ${n === 1 ? "כרטיסייה אחת" : `${n} כרטיסיות`}. הצג קבוצה`,
  },
} as const;

/** Labels on the browser's found-files list. Short field names, not notices. */
export const foundTray = {
  title: "קבצים",
  /** The floating Files button's screen reader hint and actions (components/browser/FilesButton.tsx). */
  buttonHint: 'Opens the list of files found on this page.',
  buttonOpen: 'Open',
  buttonMoveSide: 'Move to the other side',
  buttonMoveUp: 'Move up',
  buttonMoveDown: 'Move down',
  buttonMovedVertical: (dir: 'up' | 'down') => `Files button moved ${dir}`,
  /** Read out after "Move to the other side", with the side the button now sits on. */
  buttonMoved: (side: 'left' | 'right') => `Files button moved to the ${side}`,
  count: (n: string | number) => `${n} נמצאו בדף הזה`,
  clear: "נקה",
  clearLabel: "נקה את רשימת הקבצים שנמצאו",
  remove: (name: string | number) => `הסר את ${name} מהרשימה`,
  hideSmall: "הסתר קבצים קטנים",
  hidden: (n: string | number) => `${n} מוסתרים`,
  showHidden: (n: string | number) => `הצג ${n} קבצים קטנים מוסתרים`,
  hideAgain: "הסתר שוב קבצים קטנים",
  smallTag: 'Small file',
  countWithSmall: (n: string | number, small: string | number) => `${n} found on this page · ${small} small shown`,
  hideNow: (n: string | number) => `Hide ${n} small`,
  inTransfers: "בהעברות",
  view: "הצג",
  downloading: (n: string | number) => `${n} בהורדה`,
  downloadingLabel: (text: string) => `${text}. פתח העברות`,
  select: 'Select',
  /** Button on the already-in-Transfers notice. */
  open: 'Open',
  selectLabel: 'Select several files',
  selectAll: "בחר הכול",
  selectNone: "אל תבחר כלום",
  cancelSelect: "ביטול",
  downloadN: (n: string | number) => `הורד (${n})`,
  copyLink: "העתק קישור",
  selectedLabel: (n: string | number) => `${n} נבחרו`,
  capNote: (n: string | number) => `עד ${n} קבצים בבת אחת.`,
  batchTitle: (n: string | number) => `הורד ${n} קבצים`,
  batchKnown: (size: string) => `${size} בסך הכול`,
  unknownSizes: (n: string | number) => (Number(n) === 1 ? "לקובץ אחד אין גודל ידוע, ולכן הוא לא נספר." : `${n} קבצים אין גודל ידוע, ולכן הם לא נספרים.`),
  scanAgain: "סרוק שוב",
  scanAgainLabel: "שכח את הרשימה הזו וסרוק את הדף שוב",
  undo: "בטל",
  removed: (name: string | number) => `Removed ${name}.`,
  cleared: (n: string | number) => `Cleared ${n} קבצים נוקו.`,
} as const;

/** The Parts row on Add a link: your Settings value, Change for this file, or the reason the file decides. */
export const partsRow = {
  title: 'Parts',
  change: 'Change',
  close: 'Close',
  defaultTag: 'default',
  thisFile: 'this file',
  chipDefault: (n: number) => `${n} default`,
  decided: {
    sizeUnknown: 'size unknown',
    oneServer: "this server can't be split safely",
    small: 'small file',
  },
  /** Screen reader text: the row reads as one sentence, and Change stays its own button. */
  readDefault: (n: number) => `Parts, ${n}, your default`,
  readPicked: (n: number) => `Parts, ${n}, this download only`,
  readDecided: (n: number, why: string) => `Parts, ${n}, ${why}`,
} as const;

/**
 * The "Save to" card on every add screen and the browser's download card (components/add/SaveToCard.tsx): the chips,
 * the More sheet and the New folder sheet. A pick is for one download and never changes the default folder.
 */
export const saveToCard = {
  title: "שמור אל",
  chipDefault: 'Default',
  /** The type chip while Maglev can't tell the type yet, and for a batch, where each file has its own. */
  chipByType: 'By type',
  chipMore: 'More',
  noteDefault: 'Straight into your download folder',
  noteOnlyThis: 'Only for this download',
  noteBatchByType: 'Each file goes in its type folder',
  sheetSubtitle: 'Only for this download.',
  defaultFolder: "תיקיית ברירת מחדל",
  typeFolders: 'Type folders',
  yourFolders: 'Your folders',
  newFolder: 'New folder',
  newFolderHint: (root: string) => `Made inside ${root}`,
  choosePhone: 'Choose from phone',
  choosePhoneHint: "Opens Android's folder picker",
  nameTitle: 'New folder',
  nameHint: 'Maglev remembers it under Your folders.',
  nameLabel: "שם התיקייה",
  useFolder: 'Use folder',
  cancel: 'Cancel',
  missingTitle: (name: string) => `Maglev can't save to ${name}`,
  missingBody: 'The folder was moved or deleted, or access was removed.',
  /** A folder picked just now that was never saved: it did not stop working, it never worked. */
  neverWorkedBody: 'Pick another one.',
  pickAgain: 'Pick again',
  /** Spoken for the radio group of chips. */
  groupLabel: 'Choose where to save',
} as const;

/** Settings, Storage, Saved folders: the list of folders Maglev remembers from the Save to card. */
export const savedFoldersCopy = {
  title: "תיקיות שמורות",
  subtitle: 'Folders you picked for one download',
  caption: 'Removing a folder only takes it off this list. Your files stay where they are.',
  clearAll: "נקה הכול",
  clearTitle: 'Clear all saved folders?',
  clearBody: 'Maglev forgets these folders. Your files stay where they are.',
  keep: 'Keep them',
  remove: (name: string) => `Remove ${name}`,
  removed: (name: string) => `Removed ${name}.`,
  cleared: (n: number) => (n === 1 ? 'Cleared 1 saved folder.' : `Cleared ${n} saved folders.`),
  undo: 'Undo',
  emptyTitle: 'No saved folders yet',
  emptyBody: 'Pick a folder from More when you add a download. Maglev keeps your last ones here.',
} as const;

/** Labels on the browser's stream sheet. Not linted as notices; they are short field names. */
export const streamSheet = {
  title: "סטרים של וידאו",
  reading: "קורא את הסטרים",
  quality: "איכות",
  audio: "שמע",
  name: 'Name',
} as const;

// ---------------------------------------------------------------------------------------------
// Onboarding: what each step says. Plain, concrete, no hype.
// ---------------------------------------------------------------------------------------------
export const onboarding = {
  welcome: {
    title: "הורד כמעט כל קישור",
    body: "שתף אותו ל-Maglev, או הדבק אותו כאן. torrents עובדים גם.",
    detail: "חפש בהרבה מקורות בבת אחת, מצא סרטונים בדפדפן, ועקוב אחרי פידים למהדורות חדשות.",
  },
  notifications: {
    title: "דע מתי זה מוכן",
    body: "Maglev מודיע לך כשהורדה מסתיימת, ומציג התקדמות בזמן שהיא רצה ברקע.",
  },
  folder: {
    title: "תיקיית הורדות",
    body: "קבצים שהסתיימו נשמרים כאן. אפשר לשנות את זה מאוחר יותר בהגדרות.",
  },
  background: {
    title: "המשך לפעול",
    body: "Android עלול לעצור הורדות כדי לחסוך בסוללה. לאפשר ל-Maglev להמשיך לפעול?",
  },
  mobileData: {
    title: "להוריד בנתונים ניידים?",
    body: "הורדות גדולות יכולות לצרוך הרבה מחבילת הגלישה שלך.",
  },
};
/** The + button's menu (components/add/AddMenuSheet.tsx). */
export const addMenu = {
  title: "הוסף",
  magnet: "קישור magnet",
  pasteHint: 'Use the link you copied',
  typeHint: "הזן כל קישור, כולל קישור magnet",
  fileHint: "בחר אחד מהטלפון",
  searchHint: "חפש במקורות שלך",
  browseHint: "מצא קובץ או סרטון בדף אינטרנט",
  multipleTitle: "הוסף כמה קישורים",
  multipleHint: "הדבק רשימה או ייבא קובץ ‎.txt",
} as const;

/** The refusal shown inside the in-app browser, where "open the page in Maglev's browser" would send people in a circle. */
export const BROWSER_LINK_REFUSED = 'The site refused this video. Play it for a moment, then try again.';
/** The same refusal for a file in the browser sheet, where playing a video does nothing. */
export const BROWSER_FILE_REFUSED = 'The site refused this download. Reload the page, then tap the file again.';

/** Add multiple links: the Add a link field's count, the review screen, and what Add says. */
export const linkBatchCopy = {
  title: "סקירת קישורים",
  fieldLabel: "קישורים",
  found: (n: number) => `נמצאו ${n} ${n === 1 ? 'קישור' : 'קישורים'}`,
  foundInFile: (file: string, n: number) => `${file}: נמצאו ${n} ${n === 1 ? 'קישור' : 'קישורים'}`,
  noneFound: "לא נמצאו קישורים בטקסט הזה.",
  review: (n: number) => `סקירת ${n} ${n === 1 ? 'קישור' : 'קישורים'}`,
  importTxt: "ייבא קובץ ‎.txt",
  fileTooBig: "הקובץ גדול מדי לקריאה. פצל אותו ונסה שוב.",
  fileUnreadable: "לא ניתן היה לקרוא את הקובץ הזה.",
  counts: {
    found: (n: number) => `${n} נמצאו`,
    ticked: (n: number) => `${n} מסומנים`,
    inTransfers: (n: number) => `${n} כבר בהעברות`,
    cantAdd: (n: number) => `${n} לא ניתנים להוספה`,
  },
  filters: { label: 'Show', all: "הכול", ticked: "מסומנים", notTicked: "לא מסומנים", selectAll: "בחר הכול", clear: "נקה" },
  add: (n: number) => `הוסף ${n} ${n === 1 ? 'קישור' : 'קישורים'}`,
  addNone: "סמן לפחות קישור אחד",
  capNote: (n: number) => `רק ${n} הראשונים יתווספו`,
  lines: {
    torrent: "קישור magnet",
    hash: "Info hash. סמן אותו כדי להוסיף אותו כ-torrent.",
    hashName: "Torrent לפי info hash",
    serviceOn: "השירות ששמרת פעיל. הוסף את זה בנפרד.",
    torrentFile: (host: string) => `קובץ torrent · ${host}`,
    video: (host: string) => `דף וידאו · ${host}`,
    stream: (host: string) => `סטרים · ${host}`,
    file: (host: string) => `File · ${host}`,
    link: (host: string) => `קישור · ${host}`,
    playlist: "רשימת השמעה. הוסף אותה בנפרד כדי לבחור סרטונים.",
    ownNetwork: "ברשת שלך. הוסף את זה בנפרד.",
    unsupported: "זה לא קישור אינטרנט. Maglev לא יכול להוסיף אותו.",
    inTransfers: "כבר בהעברות",
    overCap: "מעל המגבלה להוספה אחת",
    later: "קישור · ייבדק בעת ההוספה",
  },
  notices: {
    added: (ok: number, total: number) => `נוספו ${ok} מתוך ${total} קישורים.`,
    someFailed: (n: number) => `${n} לא ניתנים להוספה.`,
  },
  undo: "בטל",
  /** The options row above Add: folder, video quality (only when a video page is ticked) and when it starts. */
  options: {
    row: (folder: string, videos: string | null, paused: boolean) =>
      ['Options', folder, videos, paused ? 'Add paused' : "התחל עכשיו"].filter(Boolean).join(' · '),
    title: "אפשרויות לקישורים האלה",
    videoPages: "דפי וידאו",
    videoNote: (q: string) => `כל סרטון מקבל את התמונה הגבוהה ביותר עד ${q}. השמע לפי הגדרות השמע שלך.`,
    audioNote: "כל סרטון נשמר כשמע בלבד, בפורמט שבהגדרות השמע שלך.",
    whenAdded: "בעת ההוספה",
    startNow: "התחל עכשיו",
    addPaused: "הוסף מושהה",
    network: "לפי הגדרות ← רשת. כש\"Wi-Fi בלבד\" פועל, אלה ימתינו ל-Wi-Fi.",
    done: "סיום",
  },
  saveFailed: "לא ניתן היה לשמור את רשימת הקישורים. נסה שוב.",
  /** The Transfers line for a batch. */
  line: {
    adding: (at: number, total: number) => `מוסיף קישורים: ${at} מתוך ${total}`,
    videos: (n: number) => `${n} video ${n === 1 ? 'דף וידאו נקרא' : 'דפי וידאו נקראים'} אחד אחד.`,
    waitingWifi: "ממתין ל-Wi-Fi",
    waitingOnline: "אין חיבור לאינטרנט",
    waitingTurn: "ממתין לרשימה שלפניו",
    removing: "מסיר את הקישורים שהוספת",
  },
  /** Words for an entry's result on the details screen. `failed` entries use the one-link messages. */
  results: {
    added: "נוסף",
    duplicate: "כבר בהעברות",
    no_space: "לא נוסף: האחסון מלא",
    stopped: "לא נוסף: עצרת אותו",
    listStopped: "לא נוסף: האתר עצר אותם",
    timeout: "לקח יותר מדי זמן",
    removed: "הוסר",
    waiting: "ממתין",
    reading: "קורא…",
    adding: "מוסיף…",
  },
  /** `failed` counts only real failures: already in Transfers and stopped by you are not failures. */
  summary: (added: number, total: number, failed: number) =>
    failed > 0 ? `נוספו ${added} מתוך ${total}. ${failed} לא ניתנים להוספה.` : `נוספו ${added} מתוך ${total}.`,
  summaryUndone: "הקישורים שהוספת הוסרו.",
  detailsTitle: "קישורים",
  notAFile: "זה לא קובץ, ואין וידאו בדף.",
  /** A link that isn't a video page and couldn't be added, by its kind, on the details screen. */
  failedByKind: {
    file: "Couldn't download this file. Try again.",
    stream: "לא ניתן היה להוריד את הקובץ. נסה שוב.",
    torrent: "לא ניתן היה להוסיף את ה-torrent הזה. נסה שוב.",
    link: "לא ניתן היה להשתמש בקישור. נסה שוב.",
  },
  /** Why a file or link entry failed, by the check's own code. Anything not listed reads as the one-link message. */
  failures: {
    NETWORK: "לא ניתן להגיע לאתר הזה. בדוק את הכתובת.",
    HTTP_404: "הדף לא קיים (404).",
    HTTP_STATUS: "השרת החזיר שגיאה.",
    AUTH_REQUIRED: "הקישור הזה דורש כניסה לחשבון.",
    LINK_REFUSED: "האתר דחה את הקישור.",
  },
  siteStopped: (site: string) => `${site} עצר אותם. השאר המשיכו.`,
  shareGone: "הרשימה המשותפת הזו כבר לא כאן.",
} as const;

// ---------------------------------------------------------------------------------------------
// Mobile data note on the add screens (one quiet line; the size is formatted at run time)
// ---------------------------------------------------------------------------------------------
/**
 * The one line the add screens show under the size. Null when there is nothing to say: not on mobile data,
 * or on mobile data with Wi-Fi only off and no known size. With Wi-Fi only on the download waits, so the
 * size doesn't matter.
 */
export function mobileDataLine(onMetered: boolean, wifiOnly: boolean, sizeBytes: number | null, exact = true): string | null {
  if (!onMetered) return null;
  if (wifiOnly) return "זה ממתין ל-Wi-Fi.";
  if (sizeBytes == null || !(sizeBytes > 0)) return null;
  return `אתה בנתונים ניידים. הגודל הוא ${sizeLabel(sizeBytes, exact)}.`;
}
/** The count form of `mobileDataLine` for a list: sizes aren't known before Add, so it says how many links and when sizes arrive. */
export function mobileDataCountLine(onMetered: boolean, wifiOnly: boolean, n: number): string | null {
  if (!onMetered) return null;
  if (wifiOnly) return "זה ממתין ל-Wi-Fi.";
  if (!(n > 0)) return null;
  return `אתה בנתונים ניידים. ${n} ${n === 1 ? 'קישור' : 'קישורים'}. הגודל של כל הורדה יופיע אחרי הבדיקה.`;
}

/**
 * A link download whose link had only a private key in it (a TorBox direct link with a token): Maglev keeps such links
 * on the phone, encrypted, so a restart resumes them. When it couldn't bring one back (the phone was restored, or Maglev
 * closed before it saved it), the download waits with its bytes for the link again.
 */
export const keptLinkCopy = {
  lead: 'Paste the link again to continue',
  title: 'Paste the link again',
  body: "Maglev couldn't bring this link back after it closed. Paste it again, or a fresh one, to carry on from where it stopped.",
} as const;

/**
 * Settings > Interface > Font. Each description is linted by scripts/test-copy-voice.js like a
 * banner body: at most 16 words, ends with a period. The sample is a made-up file shown in each style.
 */
export const fontStyleCopy = {
  label: "גופן",
  sampleName: 'Big Buck Bunny 1080p',
  sampleSize: '691 MB',
  options: [
    { value: 'clean', title: "נקי", description: 'Smooth and easy to read.' },
    { value: 'retro', title: "רטרו", description: 'Pixel titles, like an old terminal.' },
    { value: 'mono', title: "מונו", description: 'Fixed-width titles, names and numbers.' },
  ],
} as const;

/** Settings > Interface > Tabs. */
export const tabsCopy = {
  label: "לשוניות",
  hint: 'Choose which tabs show and their order.',
  reorderHint: "החזק לשונית וגרור כדי לסדר מחדש.",
  reorder: {
    title: "שנה סדר לשוניות",
    position: (n: number, total: number) => `Position ${n} of ${total}`,
    moveUp: (name: string) => `Move ${name} up`,
    moveDown: (name: string) => `Move ${name} down`,
  },
  alwaysShown: "מוצגת תמיד",
  assistantNote: "הפעל את העוזר בהגדרות כדי להוסיף את הלשונית שלו כאן.",
  names: {
    index: "העברות",
    search: "חיפוש",
    feeds: "פידים",
    assistant: "עוזר",
    browse: "דפדפן",
    settings: "הגדרות",
  },
} as const;

/** Settings > Appearance > App icon. The hint is linted like a banner body: at most 16 words, ends with a period. */
export const appIconCopy = {
  label: "סמל האפליקציה",
  hint: 'הסמל משתנה כשאתה יוצא מ-Maglev.',
  /** "Teal app icon, selected" */
  a11y: (name: string, selected: boolean) => `סמל האפליקציה: ${name}${selected ? ', נבחר' : ''}`,
} as const;

/** The screen shown when a screen crashes, and the crash log row in Settings > About. */
export const errorScreenCopy = {
  title: "משהו השתבש",
  body: "Maglev נתקל בבעיה במסך הזה. טען מחדש כדי לנסות שוב.",
  reload: "טען מחדש",
  copy: "העתק דוח קריסה",
  copied: "הדוח הועתק",
  copyFailed: "לא ניתן היה להעתיק את הדוח",
  about: {
    title: "דוח קריסה",
    subtitle: "נשמר בטלפון הזה בלבד. שום דבר לא נשלח.",
    copySlowStart: "העתק דוח הפעלה איטית",
    clear: "נקה את יומן הקריסות",
    clearSlowStart: "נקה הערות על הפעלה איטית",
  },
} as const;

// ---------------------------------------------------------------------------------------------
// play (0.19: Play while downloading)
// ---------------------------------------------------------------------------------------------
export const playCopy = {
  label: "נגן",
  a11y: (name: string) => `נגן את ${name}`,
  needsResume: "המשך את ההורדה קודם.",
  storageFull: "אחסון הטלפון מלא. פנה מקום כדי להמשיך להוריד.",
  noFile: "אין עדיין מה לנגן ב-torrent הזה.",
  failed: "לא ניתן היה להתחיל לנגן.",
  resumedToPlay: "חודש כדי שאפשר יהיה לנגן.",
} as const;

// ---------------------------------------------------------------------------------------------
// storage (0.19: low-storage protection and the Free up space screen)
// ---------------------------------------------------------------------------------------------
export const storageCopy = {
  /** Same words as the notification: StorageGuard.PAUSED_TITLE / PAUSED_TEXT. */
  pausedTitle: "מושהה: אחסון הטלפון כמעט מלא",
  freeUp: "פנה מקום",
  screenTitle: "פנה מקום",
  freeLabel: "פנוי עכשיו",
  reserveLabel: "נשמר פנוי עבור הטלפון שלך",
  unknown: '—',
  listTitle: "הורדות שהסתיימו, הגדולות קודם",
  emptyTitle: "אין מה להסיר",
  emptyBody: "torrents והורדות שהסתיימו יופיעו כאן, הגדולים קודם.",
  removeAction: "הסר ומחק קבצים",
  removeSelected: (n: number) => `הסר ומחק ${n} ${n === 1 ? 'פריט' : 'פריטים'}`,
  confirmTitle: "למחוק קבצים מהטלפון?",
  confirmBody: (count: number, size: string) =>
    `פעולה זו מסירה ${count} ${count === 1 ? 'פריט' : 'פריטים'} ומוחקת ${size} מהטלפון. אי אפשר לבטל.`,
  removed: (count: number) => `Removed ${count} ${count === 1 ? 'פריט הוסר' : 'פריטים הוסרו'}.`,
  removeFailed: "לא ניתן היה להסיר הכול. נסה שוב.",
  selectNone: "אל תבחר כלום",
  selectAll: "בחר הכול",
} as const;

export const sortByTypeCopy = {
  toggle: {
    title: "מיון לפי סוג",
    subtitle: "הורדות חדשות עוברות לתיקייה לפי הסוג שלהן, כמו סרטונים או מוזיקה.",
  },
  section: {
    title: "תיקיות סוגים",
    caption: 'Only new downloads. Files you have stay where they are.',
    captionOff: "הפעל \"מיון לפי סוג\" כדי לשנות את השמות האלה.",
  },
  subtitles: {
    videos: "סרטים, פרקים, קליפים וכתוביות",
    music: "שירים, אלבומים והורדות של שמע בלבד",
    documents: "PDF, ספרים, טקסט וקובצי office",
    archives: "zip, RAR, 7z ותמונות דיסק",
    apps: "קובצי APK",
    images: "תמונות",
    other: "כל דבר אחר",
  },
  examples: {
    videos: "נכנסים לכאן: mp4, mkv, avi, mov ועוד.",
    music: "נכנסים לכאן: mp3, flac, m4a, opus ועוד.",
    documents: "נכנסים לכאן: pdf, epub, docx, txt ועוד.",
    archives: "נכנסים לכאן: zip, rar, 7z, iso ועוד.",
    apps: "נכנסים לכאן: apk, xapk, apks, aab ועוד.",
    images: "נכנסים לכאן: jpg, png, webp, heic ועוד.",
    other: "נכנסים לכאן: bin, cue וכל דבר אחר.",
  },
  unwritableBanner: {
    title: (folderName: string) => `${folderName} folder can't be used`,
    body: (rootName: string) =>
      `הורדות חדשות מהסוג הזה ייכנסו ישירות ל-${rootName} במקום. שנה את שם התיקייה או בדוק אותה באפליקציית הקבצים.`,
    action: 'Rename',
  },
  renameSheet: {
    title: (folderName: string) => `שנה את שם התיקייה ${folderName} folder`,
    label: "שם התיקייה",
    help: "קבצים שכבר בתיקייה הישנה נשארים שם.",
    rename: "שנה שם",
    useDefault: (def: string) => `השתמש ב-"${def}"`,
    cancel: "ביטול",
    emptyError: "הזן שם תיקייה.",
    takenError: (otherName: string) => `${otherName} כבר משתמש בשם הזה.`,
  },
  preview: {
    sortedByType: "ממוין לפי סוג",
    pickedAsIs: "תיקייה שתבחר משמשת כמו שהיא.",
    sortedCopiedWhenDone: "ממוין לפי סוג. מועתק לכאן כשההורדה מסתיימת.",
    torrentLargestDecides: (fileName: string) => `ממוין לפי סוג. הקובץ הגדול ביותר שסימנת קובע: ${fileName}.`,
    pickedWhenItStarts: "תיקייה: תיבחר כשההורדה מתחילה",
    batchSaveTo: (root: string) => `שמור ב-${root}, כל קובץ בתיקיית הסוג שלו.`,
    unwritableFallback: (folderName: string, rootName: string) =>
      `אי אפשר להשתמש בתיקייה ${folderName}, ולכן זה הולך ל-${rootName}.`,
  },
  transferRow: {
    savedToRoot: (rootName: string) => `הסתיים · נשמר בתיקייה ${rootName} folder`,
  },
  detailBanner: {
    title: (rootName: string) => `נשמר בתיקייה ${rootName} folder`,
    body: (folderName: string) => `Maglev לא הצליח לכתוב ב-${folderName}, ולכן שמר כאן.`,
  },
} as const;

// ---- backup (Settings > Backup and restore) ----
export const backupCopy = {
  title: "גיבוי ושחזור",
  /** The name of the queue a restore hands its video downloads to. */
  restoredQueueTitle: "הורדות ששוחזרו",
  export: { title: "ייצא גיבוי", subtitle: "שמור את ההגדרות, הסימניות והרשימות שלך בקובץ אחד." },
  restore: { title: "שחזר מגיבוי", subtitle: "בחר קובץ גיבוי מהטלפון הזה." },
  includeStats: { title: "כלול סטטיסטיקות", restore: "סטטיסטיקות", note: "הסטטיסטיקות כוללות את שמות מה שהורדת ואת האתרים שממנו הגיע." },
  last: (when: string) => `גיבוי אחרון ${when}`,
  never: "אין גיבוי עדיין",
  secrets: "סיסמאות, מפתחות API וטוקנים אף פעם לא נשמרים בגיבוי.",
  notIncluded: "קבצים שהורדו, היסטוריית גלישה, היסטוריית צ'אט ויומן הקריסות לא נכללים.",
  exportDone: "הגיבוי נשמר",
  /** The file name goes in the body with break points after each dash and dot, so a narrow screen wraps it between words, not inside one. */
  exportDoneName: (name: string) => name.replace(/([-.])/g, '$1\u{200b}'),
  exportFailed: "לא ניתן היה לשמור את הגיבוי",
  exportFailedFolder: "התיקייה הזו כבר לא קיימת. בחר תיקייה אחרת.",
  exportFailedOther: "נסה שוב, או בחר תיקייה אחרת.",
  readFailed: "לא ניתן היה לקרוא את הקובץ הזה",
  previewTitle: "שחזר את הגיבוי הזה",
  partsHeader: "מה לשחזר",
  parts: {
    settings: "הגדרות",
    search: "מקורות חיפוש",
    feeds: "פידים, כללים וכותרים במעקב",
    schedule: "לוח זמנים",
    assistant: "עוזר",
    torrents: 'Torrents',
    downloads: "הורדות",
  },
  torrentsNote: "torrents והורדות נוספים כשהם מושהים. הקבצים לא נמצאים בגיבוי, ולכן Maglev בודק קודם את התיקייה השמורה.",
  settingsConfirm: {
    title: "להחליף את ההגדרות שלך?",
    body: "ההגדרות בגיבוי הזה מחליפות את אלה שבטלפון הזה. סימניות מתווספות לשלך.",
    action: 'Replace and restore',
  },
  restoreAction: "שחזר",
  restoring: "משחזר",
  doneTitle: "השחזור הסתיים",
  added: (n: number) => `${n} נוספו`,
  skipped: (n: number) => `${n} כבר כאן, דולגו`,
  failed: (n: number) => `${n} לא ניתנים להוספה`,
  queued: (n: number) => (n === 1 ? "הורדת וידאו אחת נקראת ותופיע בהורדות כשתהיה מוכנה" : `${n} הורדות וידאו נקראות ויופיעו בהורדות כשיהיו מוכנות`),
  expired: (n: number) => (n === 1 ? "הורדה אחת לא שוחזרה כי הקישור שלה פג" : `${n} הורדות לא שוחזרו כי הקישורים שלהן פגו`),
  signInAgain: (name: string) => `היכנס שוב ל-${name}`,
  openDebrid: "פתח שירותי Debrid",
  defaultFolder: (n: number) => `${n} נשמרו בתיקיית ברירת המחדל, כי התיקייה הישנה לא נמצאת בטלפון הזה`,
  sortFoldersReset: (defaults: string[]) =>
    defaults.length === 1
      ? `שוחזר. שם תיקייה אחד לא היה תקין, ולכן ${defaults[0]} חזר לברירת המחדל שלו.`
      : `שוחזר. כמה שמות תיקיות לא היו תקינים, ולכן ${defaults.join(', ')} חזרו לברירות המחדל שלהם.`,
  restartNote: "חלק מהשינויים יופיעו אחרי שתפעיל מחדש את Maglev.",
  startAll: "התחל הכול",
  started: (n: number) => `Started ${n}`,
  done: "סיום",
} as const;

// ---- stats (Stats screen) ----
export const statsCopy = {
  title: "סטטיסטיקות",
  ranges: { week: "שבוע", month: "חודש", year: "שנה", all: "הכול" },
  allTitle: "כל הזמנים",
  /** The city readout when the week, month or year on screen has nothing: "Nothing downloaded this week", "… in October". */
  emptyRange: { title: (period: string) => `לא הורד דבר ${period}`, body: 'כשהורדה מסתיימת, הבניין שלה קם' },
  sections: { overview: "סקירה", cargo: "מאיפה הורדת", saved: "נחסך", speed: "מהירות", blocker: "חוסם", records: "שיאים" },
  sectionBarLabel: "מדורי סטטיסטיקות",
  hero: {
    week: "הורדת השבוע", weekOpen: "הורדת השבוע עד כה",
    month: (m: string) => `הורדת ב${m}`, monthOpen: (m: string) => `הורדת ב${m} עד כה`,
    year: (y: string) => `הורדת ב-${y}`, yearOpen: (y: string) => `הורדת ב-${y} עד כה`,
    all: "הורדת עם Maglev",
    vs: (size: string, more: boolean, what: string, soFar: boolean) => `${size} ${more ? 'יותר' : 'פחות'} מ${what}${soFar ? ' עד כה' : ''}`,
    same: (what: string) => `כמו ${what}`,
    since: (d: string) => `מאז ${d}`,
  },
  tiles: {
    finished: "הסתיימו", failed: (n: string) => `${n} נכשלו`, noneFailed: "אף אחת לא נכשלה",
    time: "זמן שחלף", timeSub: "בזמן ההורדה",
    topSource: "המקום המוביל", ofBytes: (p: number) => `${p}% מהבייטים שהסתיימו`, notEnough: "אין מספיק עדיין",
    blocked: "נחסמו", blockedSub: "פרסומות ומעקבים", countingFromToday: "סופר מהיום",
  },
  vias: { torrent: 'Torrents', video: "אתרי וידאו", link: "קישורי קבצים", browser: "דפדפן", debrid: 'Debrid', share: "שותף ל-Maglev", unknown: "לא ידוע (לפני העדכון)" },
  viaShort: { torrent: 'torrent', video: "אתר וידאו", link: "קישור קובץ", browser: "דפדפן", debrid: 'debrid', share: "שותף" },
  cargo: {
    title: "מאיפה זה הגיע", size: "גודל", count: "כמות", measureLabel: "מדוד לפי",
    biggest: "החלק הגדול ביותר", selected: "נבחר", ofDownloads: "מכל ההורדות",
    items: (count: number, shown: string) => `${shown} ${count === 1 ? 'item' : 'items'}`,
    olderLeftOut: "חלק מההורדות הישנות לא נספרות כאן",
    ofFinishedBytes: "מהבייטים שהסתיימו",
  },
  sites: {
    title: "האתרים המובילים", rankLabel: "דרג אתרים לפי", lead: 'The sites your downloads came from. Torrents have no site and are left out.',
    debridTag: "שירות debrid", mainTag: 'top',
  },
  saved: {
    title: "מה חסכת",
    video: "וידאו", videoSub: "של צפייה נחסכו", videoOnly: "אתרי וידאו בלבד",
    songs: "שירים", albums: (n: string, count: number) => `ב-${n} ${count === 1 ? 'אלבום או רשימת השמעה' : 'אלבומים או רשימות השמעה'}`,
    photos: "תמונות", photosSub: "תמונות ופוסטים",
    files: "קבצים אחרים", filesSub: "אפליקציות, ארכיונים, מסמכים",
    records: "שיאים", noNames: "ללא שמות",
    biggest: "הגדול ביותר", longestVideo: "הסרטון הארוך ביותר", longestWait: "ההמתנה הארוכה ביותר",
  },
  quality: {
    title: "איכות ופורמט",
    mostly: (q: string) => `בעיקר ${q}.`, picked4k: (count: number, shown: string) => ` You picked 4K ${shown} ${count === 1 ? 'time' : 'times'}.`,
    video: "וידאו", audio: "שמע בלבד", photo: "תמונות",
    videos: (n: number) => (n === 1 ? "סרטון" : "סרטונים"), tracks: (n: number) => (n === 1 ? "רצועה" : "רצועות"), photosUnit: (n: number) => (n === 1 ? "תמונה" : "תמונות"),
    lowest: "480p או פחות", original: "מקורי",
    favouriteNote: "הריבועים בירוק בהיר מסמנים את הפריט המועדף עליך בכל קבוצה.",
  },
  speed: {
    title: "פינת המהירות", scope: "לחנונים",
    fastest: "ההורדה המהירה ביותר", bySource: "מהירות ממוצעת לפי מקור",
    debridFaster: (x: string) => `Debrid רץ מהר פי ${x} מה-torrents שלך.`,
    boostFaster: (x: string) => `הורדות עם Boost רצו מהר פי ${x} מההורדות האחרות שלך מאותו אתר.`,
    boost: "מצב Boost", boosted: (count: number) => (count === 1 ? 'download boosted' : "הורדות עם Boost"), boostOf: "מתוך הבייטים בהורדות עם Boost.",
    wifi: 'Wi-Fi', mobile: "נייד",
    busiest: "היום והשעה העמוסים ביותר", usually: (h: string) => `הורדות בדרך כלל מסתיימות בסביבות ${h}`,
    heatHint: "הקש או גרור על הריבועים כדי לקרוא אותם.", heatLabel: "הורדות שהסתיימו לפי יום בשבוע ושעה",
    heatRead: (d: string, from: string, to: string, n: string, busiest: boolean) => `${d} ${from}–${to} · ${n} הסתיימו${busiest ? ' · העמוס ביותר' : ''}`,
    histTitle: "כמה מהר רצו ההורדות שלך, ב-MB/s",
    histMost: (a: string, b: string) => `רובן רצו ב-${a} עד ${b} MB/s. הקש על עמודה כדי לקרוא אותה.`,
    histTop: (a: string) => `רובן רצו ב-${a} MB/s או יותר. הקש על עמודה כדי לקרוא אותה.`,
    histRead: (k: string, count: number, shown: string) => `${k} MB/s · ${shown} ${count === 1 ? 'download' : 'downloads'}`,
  },
  blocker: {
    title: "חוסם פרסומות", lead: "נחסמו בדפדפן", sub: "פרסומות, מעקבים והודעות עוגיות",
    ads: "פרסומות", trackers: "מעקבים", cookies: "הודעות עוגיות", adsAndTrackers: "פרסומות ומעקבים",
    dataSaved: "נתונים שלא נטענו", timeSaved: "זמן שלא חיכית", estimate: "הערכה", about: "בערך",
    howTitle: "איך ההערכות עובדות",
    how: "כל בקשה שנחסמה נספרת כ-24 KB ו-0.3 שניות בערך, הממוצע לבקשות פרסומות ומעקבים. הודעות עוגיות מוסתרות לא נספרות. המספרים האמיתיים משתנים הרבה מאתר לאתר, ולכן אלה מעוגלים ותמיד כתוב \"בערך\".",
    since: (d: string) => `סופר מאז ${d}`,
  },
  streak: {
    title: "רצפים ואבני דרך", scope: "כל הזמנים",
    inARow: "ימים ברצף", longest: (n: string, span: string) => `הארוך ביותר: ${n}, ${span}`,
    stripLabel: "28 הימים האחרונים, ריבוע מלא הוא יום שבו משהו הסתיים",
    today: "היום",
    quiet: "כרטיס חדש נחתם כאן בשקט. בלי התפרצויות, בלי חלונות קופצים.",
    notYet: "עדיין לא", fresh: "חדש", ticketsLabel: "כרטיסי אבני דרך",
    milestones: {
      gb100: "100 GB ראשונים", dl1000: "1,000 הורדות", first4k: "סרטון 4K ראשון", streak: "הרצף הארוך ביותר",
      firstDebrid: "הורדת debrid ראשונה", night50: "50 הורדות אחרי חצות",
      tb1: (gb: string) => `${gb} מתוך 1,024 GB`, dl5000: (n: string) => `${n} מתוך 5,000`,
    },
  },
  year: {
    title: "סיכום השנה",
    teaser: (y: string) => `הכרטיס שלך ל-${y} : הכרטיס יגיע ב-1 בדצמבר`, teaserSub: "הוא נשאר כאן עד 31 בינואר.",
    here: (y: string) => `הכרטיס שלך ל-${y} : הכרטיס זמין עד 31 בינואר. בחר מה יוצג בו ושתף אותו.`,
    shareTicket: "שתף כרטיס", shareLabel: "שתף כרטיס סיכום שנתי", nothing: "עוד אין מה להציג בכרטיס",
    sheetTitle: (y: string) => `הכרטיס שלך ל-${y} : כרטיס סיכום שנתי`,
    sheetLead: "נוצר בטלפון הזה. שום דבר לא יוצא ממנו עד שתשתף את התמונה.",
    show: "הצג בכרטיס",
    options: { media: "וידאו ומוזיקה", shared: "שיתוף בחזרה", run: "הרצף הארוך ביותר", speed: "מהירות שיא", biggest: "הקובץ הגדול ביותר", site: "האתר המוביל", ads: "מודעות ועוקבים שנחסמו", hour: "שעת יציאה רגילה" },
    /** The short labels under each figure on the card. */
    labels: { media: "וידאו ומוזיקה", shared: "שותפו בחזרה", run: "הרצף הארוך ביותר", speed: "מהירות שיא", biggest: "הקובץ הגדול ביותר", site: "האתר המוביל", ads: "נחסמו" },
    /** "blocked" counts ads and trackers; the longer words do not fit under a figure in a row of three. */
    loadFailed: "לא ניתן היה לטעון את הכרטיס שלך.", retry: "נסה שוב",
    downloadsUnit: (count: number) => (count === 1 ? 'download' : "הורדות"),
    privacyNote: "הכרטיס מציג כמויות ולכל היותר שם של אתר אחד. הוא לא כולל כותרות, שמות קבצים, כתובות דפים או מילות חיפוש.",
    shareImage: "שתף תמונה", close: "סגור",
    /** Drawn in capitals on the card (textTransform), so the copy itself stays in sentence case. */
    kicker: (y: string) => `השנה שלי: ${y} ב-Maglev`,
    /** "1,284 downloads, mostly after dark." The night words only when most finishes were from 21:00 to 04:59. Without the count (it is the big number) only the night words. */
    story: (n: string, count: number, night: boolean, withCount = true) =>
      withCount ? `${n} ${count === 1 ? 'download' : "הורדות"}${night ? ", בעיקר אחרי החשכה." : '.'}` : night ? "בעיקר אחרי החשכה." : '',
    /** The hour goes where the bar is, so it can be bold. */
    departs: "הרכבת יוצאת בדרך כלל ב-|.",
    tagline: "מוריד כמעט כל קישור",
  },
  board: {
    title: "פרטים לחנונים", button: "לוח יציאות", sub: "מספרים גולמיים לטווח הזה",
    head: { platform: "רציף", number: "מספר" },
    p1: "רציף 1 · Torrents", p2: "רציף 2 · רשת", p3: "רציף 3 · אמינות", p4: "רציף 4 · זמן",
    downloaded: "הורדו", uploaded: "הועלו", ratio: "יחס שיתוף",
    wifi: "דרך Wi-Fi", mobile: "דרך נתונים ניידים", boost: "בייטים ניידים במצב Boost", debrid: "דרך debrid",
    firstTry: "הסתיימו בניסיון הראשון", retried: "נוסו שוב", failed: "נכשלו", cancelled: "בוטל",
    downloading: "בהורדה", avgWait: "המתנה ממוצעת עד הסיום", kept: "רשומות שנשמרו",
  },
  tabsLabel: "טווח", prev: (k: string) => `Previous ${k}`, next: (k: string) => `Next ${k}`,
  footer: "הסטטיסטיקות נשארות בטלפון הזה.",
  menu: { title: "אפשרויות הסטטיסטיקה", label: "עוד אפשרויות", shareCard: "שתף כרטיס סיכום שנתי", keepsLabel: "מה הסטטיסטיקות שומרות" },
  privacy: {
    title: "מה הסטטיסטיקות שומרות",
    rows: { title: "שורה אחת לכל הורדה שהסתיימה", keep: "שנה", what: "גודל, זמן, בייטים ב-Wi-Fi ובנייד, ניסיונות חוזרים, סוג, שם קובץ, מאיפה זה הגיע, שם אתר (מארח בלבד), פורמט, אורך." },
    days: { title: "סיכומים יומיים", keep: "עד שתשכח אותם", what: "בייטים, הסתיימו, נכשלו, זמן שחלף, פרסומות ומעקבים שנחסמו (כללי בלבד)." },
    months: { title: "סיכומים חודשיים", keep: "עד שתשכח אותם", what: "שורות ישנות משנה מקופלות לכאן." },
    names: "שמות קבצים נשארים בטלפון הזה. הם אף פעם לא עולים לכרטיס המשותף.",
    never: "לא נשמרים לעולם: כתובות דפים, כותרות דפים, מילות חיפוש.",
    backup: "סטטיסטיקות, כולל נתונים חדשים, נכנסות לגיבוי כשאתה מסמן אותן.",
    forget: "שכח היסטוריה", close: "סגור",
    keep: "שמור סטטיסטיקה", keepOn: "הורדות חדשות נספרות במכשיר הזה.", keepOff: "כבוי: הורדות חדשות לא נספרות. הנתונים נשמרים עד שתמחק אותם.",
  },
  forget: {
    title: "לשכוח את היסטוריית הסטטיסטיקות?",
    body: "פעולה זו מסירה כל הורדה, יום וחודש שתועדו. הקבצים שהורדת נשארים. אי אפשר לבטל.",
    confirm: "שכח היסטוריה", cancel: "ביטול",
  },
  off: { title: "הסטטיסטיקות כבויות", body: "Maglev לא שומר סטטיסטיקות כרגע.", turnOn: "הפעל סטטיסטיקות", card: "הפעל סטטיסטיקות כדי לראות כאן את ההורדות שלך. שום דבר לא נרשם כשהן כבויות." },
  failedRead: { title: "לא ניתן היה לקרוא את הסטטיסטיקות", body: "נסה שוב מאוחר יותר." },
} as const;

// region photos
/**
 * Photo, the third choice beside Video and Audio for a post with photos (Instagram): on Download options, and on the
 * Quick card (share/QuickShareText.kt holds the card's words; scripts/test-video-sites.js keeps them equal).
 */
export const photoCopy = {
  label: "תמונה",
  listLabel: "תמונות",
  row: (position: number) => `תמונה ${position}`,
  size: (width: number | null, height: number | null) => (width && height ? `${width} × ${height}` : "גודל מלא"),
  one: (width: number | null, height: number | null) => (width && height ? `תמונה · ${width} × ${height}` : "תמונה"),
  youllGetOne: (width: number | null, height: number | null) => (width && height ? `תקבל את התמונה · ${width} × ${height}` : "תקבל את התמונה"),
  youllGetSome: (n: number) => (n === 1 ? "תקבל תמונה אחת" : `תקבל ${n} תמונות`),
  cardAll: (n: number) => `תקבל את כל ${n} התמונות`,
  oneByOne: "גודל מלא, נשמרות אחת אחרי השנייה.",
  picked: (k: number, n: number) => `${k} מתוך ${n} נבחרו`,
  pickAll: "בחר הכול",
  clearAll: "נקה הכול",
  pickOne: "בחר לפחות תמונה אחת.",
  /** The file names of a carousel: the name you type, then each photo's place in the post. */
  namesHint: (ext: string) => `כל תמונה מקבלת את המספר שלה: 2.${ext}, 3.${ext}…`,
  /** All: a post with photos and videos, every item saved, photos as photos and videos as video. Where such a post opens. */
  allLabel: "הכול",
  itemsLabel: "תמונות וסרטונים",
  videoRow: (position: number) => `סרטון ${position}`,
  youllGetItems: (photos: number, videos: number) =>
    photos === 0
      ? `תקבל ${videos === 1 ? 'סרטון אחד' : `${videos} סרטונים`}`
      : videos === 0
        ? `תקבל ${photos === 1 ? 'תמונה אחת' : `${photos} תמונות`}`
        : `תקבל ${photos === 1 ? 'תמונה אחת' : `${photos} תמונות`} ו${videos === 1 ? 'סרטון אחד' : `${videos} סרטונים`}`,
  allOneByOne: (quality: string) =>
    quality === 'best' ? "תמונות בגודל מלא, סרטונים באיכות הטובה ביותר, נשמרים אחד אחרי השני." : `תמונות בגודל מלא, סרטונים עד ${quality}, נשמרים אחד אחרי השני.`,
  itemNamesHint: "כל תמונה וסרטון מקבלים את מקומם בפוסט כמספר.",
  pickOneItem: "בחר לפחות תמונה או סרטון אחד.",
} as const;
// endregion photos
// region snapchat
/**
 * Snapchat's read errors. Its reader breaks whenever Snapchat changes its pages and catches up when the video reader
 * updates itself, so the message says to come back later rather than to try again or open the browser. Kotlin's
 * `VideoSites` and `QuickShareText` hold the same words; scripts/test-video-sites.js keeps them equal.
 */
export const snapchatCopy = {
  downTitle: "נסה את Snapchat שוב מאוחר יותר",
  down: "Snapchat לא עובד כרגע. Maglev מעדכן את קורא הווידאו שלו בעצמו, ולכן נסה שוב מאוחר יותר.",
  storyTitle: "Maglev לא יכול לשמור את זה מ-Snapchat",
  story: "אי אפשר לשמור סטוריז ופרופילים של Snapchat.",
} as const;
// endregion snapchat

// region quick share
/** The card that floats over the app you shared from. Mirrored in share/QuickShareText.kt; scripts/test-quick-share.js keeps them equal. */
export const quickShareCopy = {
  setting: {
    title: "התחל מיד הורדות מקישורים ששותפו",
    subtitle: 'Magnets, torrent files and file links from other apps start at once, with all their files. With a default debrid service, magnets go there instead. Web pages still ask.',
  },
  gettingDetails: "מקבל פרטים…",
  magnetName: "קישור magnet",
  torrentName: "קובץ torrent",
  adding: "מוסיף…",
  sizeUnknown: "גודל לא ידוע",
  savesTo: "נשמר אל",
  download: "הורד",
  downloadAnyway: "הורד בכל זאת",
  openInMaglev: "פתח ב-Maglev",
  freeUpSpace: "פנה מקום",
  findVideos: "מצא סרטונים בדף הזה",
  close: "סגור",
  webPage: "זה דף אינטרנט, לא קובץ",
  /** A link whose name doesn't say what it is, while the card asks its server (at most 5 s). */
  checking: "בודק את הקישור…",
  /** The server answered 429 or 503 when the card asked what the link is. */
  serverBusy: "השרת עסוק",
  /** The card got no usable answer (no network, an error, or 5 s passed). It is not a claim that the link is a page. */
  couldNotCheck: "לא ניתן היה לבדוק את הקישור הזה",
  tryAgain: "נסה שוב",
  /** A cloud share link with no file behind it (a folder, a private or deleted file): opens Add a link. */
  pasteAnother: "הדבק קישור אחר",
  noLink: "אין קישור במה ששיתפת",
  copyDetails: "העתק פרטים",
  detailsCopied: "הועתק. הדבק אותו בדוח הבאג שלך.",
  alreadyIn: "כבר ב-Maglev",
  /** Add to queue: the same add, paused. Mirrored in share/QuickShareText.kt. */
  addToQueue: 'Add to queue',
  addedToQueue: 'Added to queue',
  addingToQueue: 'Adding to queue',
  added: "נוסף ל-Maglev",
  addedServiceLater: "נוסף ל-Maglev. יתחיל כשתפתח את האפליקציה.",
  couldNotAdd: "לא ניתן היה להוסיף את זה. נסה שוב.",
  /** A magnet sent to the default debrid service without the card. The service gets it a few seconds later, so this
   * says it is on its way, not that it arrived. Mirrored in share/QuickShareText.kt sendingTo. */
  sendingTo: (service: string) => `שולח אל ${service}`,
  engineFailed: "Maglev לא הצליח להתחיל. פתח את האפליקציה ונסה שוב.",
  /** The low-space line. Same wording as freeUpLine in utils/admissionCopy.ts; mirrored in QuickShareText.kt notEnoughSpace. */
  notEnoughSpace: (shortfall: string, othersPending: boolean) =>
    `אין מספיק מקום. פנה ${shortfall} כדי להוריד את זה.${othersPending ? ' ההורדות האחרות שלך תופסות את השאר.' : ''}`,
  /** Mirrored in share/QuickShareText.kt someKept. */
  someKept: (kept: number, total: number) => `נוספו ${kept} מתוך ${total} קבצים. את השאר לא ניתן היה לקרוא.`,
  /**
   * The bar a share shows with Download right away on (share/QuickShareBar.kt): "Adding to Maglev" with Undo and Open,
   * its muted line is the site and what will be saved (`video.upTo`, the audio format), never a claim about the video.
   */
  bar: {
    startsLater: "זה יתחיל כשתפתח את האפליקציה.",
    already: "הסרטון הזה כבר נוסף",
    cancelled: "בוטל",
    undo: "בטל",
    open: "פתח",
  },
  /** The Quick card for a video link (share/QuickVideoFlow.kt) and its background job's notices (VideoJobs.kt). */
  video: {
    experimental: "ניסיוני",
    readingVideo: "קורא את הסרטון…",
    lookingForVideo: "מחפש סרטון בדף הזה…",
    readingPlaylist: "קורא את רשימת ההשמעה…",
    stillReading: "עדיין קורא. חלק מהאתרים לוקחים זמן.",
    downloadAfterRead: "בחירה בהורדה שומרת את הקישור מיד אחרי קריאתו.",
    gettingReady: "מכין את תמיכת הווידאו…",
    moreOptions: "עוד אפשרויות",
    pickQuality: "בחר איכות",
    readThisVideo: "קרא את הסרטון הזה",
    pageLinkTitle: "קישור לדף וידאו",
    partOfPlaylist: "חלק מרשימת השמעה",
    getPlaylist: "קבל את רשימת ההשמעה",
    chooseVideos: "בחר סרטונים",
    openInBrowser: "פתח בדפדפן של Maglev",
    updateNow: "עדכן עכשיו",
    addingToMaglev: "מוסיף ל-Maglev",
    slowTitle: "האתר הזה לוקח יותר מדי זמן",
    slowBody: "Maglev ממשיך לנסות עוד קצת. אפשר גם לפתוח אותו בדפדפן של Maglev.",
    playlistTitle: "הקישור הזה הוא רשימת השמעה",
    playlistBody: "בחר אילו סרטונים להוריד.",
    tooLongBody: "נסה שוב, או פתח אותו בדפדפן של Maglev.",
    noSpaceTitle: "אין מספיק מקום לסרטון הזה",
    alreadyBody: "הוא בהעברות.",
    /** A background job whose add the engine refused because the download folder can't be written. */
    storageTitle: "Maglev לא יכול לשמור בתיקיית ההורדות שלך",
    storageBody: "בחר את התיקייה שוב בהגדרות האחסון.",
    openStorage: "הגדרות אחסון",
    show: "הצג",
    /** Under the quality chips when Download right away is on and Video quality is Ask each time; Change opens the setting. */
    askHint: "בחרת \"שאל בכל פעם\" עבור איכות הווידאו. כדי להוריד בלי הכרטיס הזה, בחר איכות ב\"הגדרות ← אתרי וידאו\".",
    change: "שנה",
    /** Under the title when Download right away is on but notifications are off, so the card opened. */
    needsNotifications: "הורדה מיידית דורשת התראות. הפעל אותן בהגדרות.",
    upTo: (quality: string) => `עד ${quality === '720p' ? '720p' : '1080p'}`,
    postVideos: (n: number) => `בפוסט הזה יש ${n} סרטונים. Maglev שומר את הראשון.`,
    tooLong: (host: string) => `${host} לקח יותר מדי זמן להשיב`,
    freeUp: (size: string) => `פנה ${size} כדי להוריד אותו.`,
    /** Error titles, banner style. The bodies are VIDEO_SITE_MESSAGES' wording. */
    errorTitles: {
      SITE_NOT_SUPPORTED: "אין כאן סרטון ש-Maglev יכול לקרוא",
      SITE_STREAM_ONLY: "שמור את זה מהדפדפן של Maglev",
      SITE_NO_FORMAT: "Maglev לא יכול לשמור את הסרטון הזה",
      SITE_PROTECTED: "הסרטון הזה נעול",
      SITE_UNAVAILABLE: "הסרטון הזה לא זמין",
      SITE_NEEDS_LOGIN: "דורש את החשבון שלך",
      SITE_SIGN_IN_REFUSED: "החשבון שלך לא יכול לצפות בזה",
      SITE_BLOCKED_WITH_SIGN_IN: "YouTube חסם אותו",
      SITE_RATE_LIMITED: "יותר מדי סרטונים לעכשיו",
      SIGN_IN_PRIVATE: "הגלישה הפרטית פועלת",
      SIGN_IN_BROWSER_UNSUPPORTED: "אי אפשר להשתמש בדפדפן של Maglev",
      SIGN_IN_MISSING: "דורש את החשבון שלך",
      /** `SIGN_IN_MISSING` from your cookies file. */
      SIGN_IN_MISSING_FILE: "לא נמצא בקובץ העוגיות שלך",
      SIGN_IN_FILE_UNREADABLE: "ייבא שוב את קובץ העוגיות",
      SIGN_IN_UNAVAILABLE: "לא ניתן היה להשתמש בחשבון שלך",
      SITE_NO_VIDEO: "אין וידאו בפוסט הזה",
      SITE_SNAPCHAT_DOWN: snapchatCopy.downTitle,
      SITE_SNAPCHAT_STORY: snapchatCopy.storyTitle,
      STREAM_LIVE: "זה שידור חי",
      SITE_UPCOMING: "הסרטון הזה עוד לא התחיל",
      NETWORK: "אתה לא מחובר לאינטרנט",
      VIDEO_SITES_OUTDATED: "תמיכת הווידאו צריכה עדכון",
      SITE_JS_ENGINE_FAILED: "לא ניתן לקרוא את YouTube במכשיר הזה",
      SITE_BLOCKS_READER: 'This site is blocking Maglev',
      PLAYLIST_EMPTY: "אין מה להוריד ברשימת ההשמעה הזו",
      LAN_ADDRESS: "הכתובת הזו נמצאת ברשת שלך",
      SITE_FAILED: "לא ניתן היה לקרוא את הסרטון הזה",
    },
  },
} as const;
// endregion quick share

// region watch
/** Watch for a title. Screens: Settings > Watches, the Watch button on Search. */
export const watchCopy = {
  title: "מעקבים",
  rowTitle: "מעקבים",
  rowValue: (n: number) => (n === 0 ? "אין" : n === 1 ? "כותר אחד" : `${n} כותרים`),
  intro: 'Get told when a new copy of a title shows up.',
  emptyTitle: 'Not watching anything',
  empty: 'Search for a title and tap Watch.',
  watchButton: "עקוב",
  watchHint: "עקוב אחרי החיפוש הזה",
  watching: (q: string) => `עוקב אחרי "${q}"`,
  watchingBody: "תקבל התראה כשיופיע עותק חדש. אפשר לשנות בהגדרות, מעקבים.",
  capNotice: "אפשר לעקוב אחרי עד 20 כותרים. מחק אחד קודם.",
  alreadyNotice: "אתה כבר עוקב אחרי זה.",
  mobileData: "השתמש בנתונים ניידים",
  mobileDataHint: "כבוי אומר Wi-Fi בלבד.",
  pause: "השהה",
  resume: "המשך",
  paused: "מושהה",
  delete: "מחק",
  deleteTitle: "למחוק את המעקב הזה?",
  deleteBody: "תפסיק לקבל עליו התראות.",
  lastNew: (name: string) => `החדש האחרון: ${name}`,
  noneNew: "אין חדש עדיין",
  every: "בדוק כל",
  backgroundNote: 'Checks can run a little late. Force-stopping Maglev pauses them.',
  riskyRow: "הורד ממקורות מסוכנים",
  riskyHint: 'Off: a copy found only on a risky source opens in Search first, with its warning.',
  riskyHintNoWarnings: "הפעל קודם את \"הזהר ממקורות מסוכנים\" ב\"הגדרות, מקורות חיפוש\".",
  /** The Add screen banner for a copy a watch found only on risky sources. Same words as the Search row. */
  riskyBanner: (names: string) => `מקור מסוכן: ${names}`,
} as const;
// endregion watch

// region updates
/** In-app updates and Report a bug. Screens: Settings > About. */
export const updateCopy = {
  versionBadge: "יש עדכון זמין",
  check: {
    title: "בדוק אם יש עדכונים",
    checking: "בודק…",
    upToDate: "אתה מעודכן",
    failed: "לא ניתן היה לבדוק. נסה שוב.",
    /** GitHub's rate limit, and github.com's own address couldn't answer either. `time` is local, like 14:20. */
    busy: (time: string | null) => (time ? `GitHub עסוק כרגע. נסה שוב אחרי ${time}.` : "GitHub עסוק כרגע. נסה שוב מאוחר יותר."),
    unverified: "לא ניתן היה לאמת את פרטי העדכון",
    noKey: "הגרסה הזו לא יכולה לבדוק עדכונים",
  },
  /** The newest release needs a newer Android than this phone has. */
  newerAndroid: (version: string, needs: string, stays: string, here: string) =>
    `Maglev ${version} דורש Android ${needs}. הטלפון הזה נשאר על ${stays}, הגרסה האחרונה עבור Android ${here}.`,
  /** Settings > Updates: the manual check that reads GitHub's tags and digests, not the signed update information. */
  unsigned: {
    title: "בדוק עדכונים בדרך אחרת",
    subtitle: "השתמש בזה רק אם הבדיקה הרגילה נכשלת. Maglev ישאל קודם.",
    dialogTitle: "לבדוק בלי החתימה?",
    dialogBody:
      "Maglev מציע בדרך כלל רק מהדורות שפרטי העדכון שלהן חתומים. הבדיקה הזו קוראת במקום זאת את רשימת המהדורות של GitHub. Maglev ו-Android עדיין בודקים שהקובץ שלנו ושהוא חדש יותר לפני ההתקנה. הוא לא יותקן מעצמו, ושום דבר שהוא מוצא לא נשמר.",
    confirm: "בדוק ב-GitHub",
    cancel: "ביטול",
  },
  available: (version: string) => `Maglev ${version} זמין`,
  managedBy: (by: 'fdroid' | 'obtainium' | 'play' | 'accrescent' | 'store') =>
    by === 'accrescent'
      ? "העדכונים מגיעים מ-Accrescent."
      : by === 'store'
        ? "העדכונים מגיעים מחנות האפליקציות שממנה התקנת את Maglev."
        : `העדכונים מגיעים מ-${by === 'fdroid' ? 'F-Droid' : by === 'obtainium' ? 'Obtainium' : 'Google Play'}.`,
  updatesRow: { title: "עדכונים", autoCheck: "בדוק אוטומטית", autoCheckHint: "פעם ביום, Maglev שואל את GitHub מהי הגרסה האחרונה." },
  modes: [
    { value: 'ask', title: "ספר לי", description: "קבל התראה כשיוצאת גרסה חדשה." },
    { value: 'download', title: "הורד ב-Wi-Fi, ואז שאל", description: "הקובץ יורד ב-Wi-Fi. אתה בוחר מתי להתקין." },
    { value: 'auto', title: "התקן אוטומטית", description: "יורד ב-Wi-Fi, ואז מותקן כשאין העברות פעילות." },
  ],
  card: {
    title: (version: string) => `Maglev ${version}`,
    whatsNew: "מה חדש",
    noNotes: "אין הערות מהדורה.",
    download: "הורד",
    downloadSize: (size: string) => `הורד · ${size}`,
    unsigned: "נמצא בלי חתימת העדכון. Maglev עדיין בודק את הקובץ לפני ההתקנה, ואתה תאשר את ההתקנה.",
    later: "מאוחר יותר",
    openNetwork: "פתח את הגדרות הרשת",
    skip: "דלג על הגרסה הזו",
    checkAgain: "בדוק שוב",
    stillNewest: "זו עדיין הגרסה החדשה ביותר.",
    checkAgainFailed: "לא ניתן היה לבדוק. נסה שוב מאוחר יותר.",
    install: "התקן",
    retry: "נסה שוב",
    allowInstalls: "אפשר התקנות",
    downloading: "מוריד",
    waitingForWifi: "ממתין ל-Wi-Fi",
    /** A tapped Download while Wi-Fi only is on and the phone is on mobile data. */
    waitingForWifiRule: "ממתין ל-Wi-Fi. \"Wi-Fi בלבד\" פועל ב\"הגדרות ← רשת\".",
    installing: "מתקין",
    confirm: "אשר במסך ש-Android מציג.",
    ready: (version: string) => `Maglev ${version} מוכן`,
  },
  /** Two-sentence status lines on the card; they name the setting and the way out, so they run past the notice length. */
  blockedBy: {
    wifi: "\"Wi-Fi בלבד\" פועל, ולכן זה ממתין ל-Wi-Fi. התחבר ל-Wi-Fi, או שנה ב\"הגדרות ← רשת\".",
    vpn: "\"VPN בלבד\" פועל, ולכן זה ממתין ל-VPN. הפעל את ה-VPN, או שנה ב\"הגדרות ← רשת\".",
  },
  /** Why a file failed its checks, one short line under the notice. The keys are the engine's reason strings. */
  refusals: {
    'missing file': "ההורדה ניזוקה.",
    'size mismatch': "ההורדה ניזוקה.",
    'sha256 mismatch': "ההורדה ניזוקה.",
    'unreadable package': "ההורדה ניזוקה.",
    'installed app unreadable': "Maglev לא הצליח לקרוא את האפליקציה המותקנת.",
    'installed signer unreadable': "Maglev לא הצליח לקרוא את האפליקציה המותקנת.",
    'not a release copy': "העותק הזה של Maglev לא יכול לעדכן את עצמו. התקן את המהדורה מ-GitHub.",
    'wrong package': "זה לא עדכון של Maglev.",
    'different signer': "הוא לא נחתם על ידי Maglev.",
    'signer unreadable': "הוא לא נחתם על ידי Maglev.",
    "versionCode not the manifest's": "הוא לא תואם למהדורה שהוכרזה.",
    "versionCode not the tag's": "הוא לא תואם למהדורה שהוכרזה.",
    pulled: "המהדורה הזו נמשכה בחזרה.",
    'not newer': "הוא לא חדש יותר מהגרסה הזו.",
    'needs a newer Android': "הוא דורש גרסה חדשה יותר של Android.",
    "no code for this phone's ABI": "הוא לא נבנה עבור הטלפון הזה.",
    'too large': "הוא גדול מדי.",
    'unexpected address': "הוא הגיע מכתובת לא צפויה.",
  } as Record<string, string>,
  notices: {
    invalid: "העדכון הזה לא עבר את הבדיקות של Maglev, ולכן לא הותקן.",
    needsPermission: "כדי להתקין עדכונים, אפשר ל-Maglev להתקין אפליקציות.",
    restartWarning: "Maglev ייסגר כדי לבצע התקנה. לחץ על ההתראה כדי לפתוח אותו שוב.",    downloadFailed: "לא ניתן היה להוריד את העדכון. נסה שוב.",
    blocked: "אי אפשר להוריד כרגע. בדוק את החיבור ונסה שוב.",
    storageFull: "אין מספיק מקום לעדכון.",
    installFailed: "Android לא התקין את העדכון. נסה שוב.",
    cantInstallHere: "העדכון הזה לא יכול להיות מותקן בטלפון הזה.",
    notOffered: "העדכון הזה כבר לא מוצע. בודק שוב.",
    androidBlocked: "Android חסם את העדכון. הקש כדי לנסות שוב.",
    checkFirst: "לא ניתן היה לבדוק את העדכון שוב. נסה שוב מאוחר יותר.",
    checkFirstAt: (time: string) => `לא ניתן היה לבדוק את העדכון שוב. נסה שוב אחרי ${time}.`,
    /** The install never reported back, so the file is still here and Install tries again. */
    installDidntFinish: "ההתקנה לא הסתיימה. הקש על \"התקן\" כדי לנסות שוב.",
  },
  hints: {
    firstUpdate: "Android מבקש ממך לאשר את העדכון הראשון. אחרי זה, עדכונים יכולים להתקין את עצמם.",
  },
  /** A copy signed with another key than the releases: Android refuses every update over it. */
  foreign: {
    body: "העותק הזה של Maglev נבנה על ידי מישהו אחר, ולכן הוא לא יכול לעדכן את עצמו. התקן פעם אחת את הגרסה מ-GitHub, ומכאן העדכונים יעבדו.",
    button: "פתח את GitHub",
    devBuild: "זו גרסת debug, ולכן היא לא מעדכנת את עצמה.",
  },
  report: {
    title: "דווח על באג",
    subtitle: "נפתח ב-GitHub",
  },
} as const;
// endregion updates

// region self-updating lists
export const listsCopy = {
  autoUpdate: "עדכן רשימות אוטומטית",
  checkNow: "בדוק עכשיו",
  checking: "בודק",
  adList: {
    title: "רשימות סינון",
    updated: (when: string) => `עודכן ${when}`,
  },
  sources: {
    title: "מקורות חיפוש ו-trackers",
    updated: (when: string) => `עודכן ${when}`,
    /** After a check that found the list current or applied a new one. */
    checked: (when: string) => `נבדק ${when}`,
    builtIn: "מובנה",
  },
  /** Short results shown in the row value. */
  values: {
    upToDate: "מעודכן",
    updated: "עודכן",
    updatedSources: (n: number | string) => `עודכן. ${n} מקורות השתנו`,
    failed: "לא ניתן היה לבדוק. נסה שוב.",
  },
  /** Sentences shown under a row. */
  hints: {
    autoUpdateSubtitle: "רשימות סינון, מקורות חיפוש ו-trackers, פעם ביום.",
    rejected: "הרשימה לא עברה את הבדיקות של Maglev, ולכן לא נעשה בה שימוש.",
    blocked: "הגדרות הרשת שלך חוסמות את ההורדה הזו כרגע.",
    noBrowser: "הדפדפן לא יכול להיפתח במכשיר הזה, ולכן לא נעשה שימוש ברשימות חסימת המודעות.",
  },
  providers: {
    turnedOff: "כובה על ידי Maglev",
    turnedOffWithNote: (note: string) => `כובה על ידי Maglev. ${note}`,
  },
  browser: {
    upToDate: "רשימת החסימה כבר מעודכנת.",
  },
} as const;
// endregion self-updating lists

// region browser find and text size
export const findCopy = {
  menuRow: "חיפוש בדף",
  placeholder: "חיפוש בדף",
  noMatches: "אין התאמות",
  count: (n: number | string, total: number | string) => `${n}/${total}`,
  matchLabel: (n: number | string, total: number | string) => `התאמה ${n} מתוך ${total}`,
  previous: "ההתאמה הקודמת",
  next: "ההתאמה הבאה",
  close: "סגור חיפוש",
} as const;

export const textSizeCopy = {
  menuRow: "גודל טקסט",
  title: "גודל טקסט",
  settingsLabel: "גודל טקסט",
  value: (percent: number | string) => `${percent}%`,
  smaller: "טקסט קטן יותר",
  larger: "טקסט גדול יותר",
  reset: "איפוס",
} as const;
// endregion browser find and text size

// region long names: a transfer's whole name on its detail screen and above the selection bar
export const longNameCopy = {
  more: "הצג עוד",
  less: "הצג פחות",
} as const;
// endregion long names

// region star prompt
export const starCopy = {
  title: "נהנה מ-Maglev?",
  body: "כוכב ב-GitHub עוזר לאנשים אחרים למצוא אותו.",
  star: "תן כוכב ב-GitHub",
  notNow: "לא עכשיו",
  never: "אל תשאל שוב",
} as const;
// endregion star prompt

// region subtitle settings. Strings shared with the sheet live in utils/subtitles/copy.ts.
export const subtitleSettingsCopy = {
  languages: {
    title: "שפות",
    caption: 'First on the list wins. Empty follows your phone.',
    yours: "השפות שלך",
    all: "כל השפות",
    search: "חפש שפות",
    followsPhone: "עוקב אחרי הטלפון שלך עד שתבחר שפה.",
    noMatchTitle: 'No language found',
    noMatch: (query: string) => `אין שפה שמתאימה ל-"${query}".`,
    moveUp: (name: string) => `הזז את ${name} למעלה`,
    moveDown: (name: string) => `הזז את ${name} למטה`,
    remove: (name: string) => `הסר את ${name}`,
  },
  hearing: {
    title: "לקויי שמיעה",
    caption: "כתוביות שמתארות גם צלילים. \"הצג שניהם\" מציג אותן לצד האחרות.",
  },
  sources: {
    title: "מקורות כתוביות",
    pageTitle: "מקורות כתוביות",
    caption: "Maglev שואל את המקורות שהפעלת כשאתה מקיש על \"מצא כתוביות\".",
    empty: "אין מקורות עדיין",
    emptyBody: "מקורות מגיעים עם עדכוני האפליקציה והרשימות.",
    on: (n: number) => `פועל · ${n}`,
    off: "כבוי",
    nothingOnTitle: 'No sources on',
    nothingOn: 'Turn on a source below.',
    footer: "Maglev לא מארח כתוביות. המקורות הם אתרי צד שלישי.",
    listLine: (when: string) => `רשימת מקורות: ${when}`,
    toggle: (name: string) => `השתמש ב-${name} לכתוביות`,
    matchesBy: "מוצא כתוביות",
    spokenLanguages: "שפות",
    website: "אתר",
  },
  account: {
    title: "חשבון OpenSubtitles",
    subtitle: "היכנס כדי להעלות את המגבלה היומית שלך",
  },
  opensubtitles: {
    addTitle: "הוסף את OpenSubtitles",
    addSubtitle: "דורש מפתח API חינמי",
    title: 'OpenSubtitles',
    pageTitle: 'OpenSubtitles',
    enableTitle: "השתמש ב-OpenSubtitles",
    enableSubtitle: "מחפש לפי טביעת אצבע של הקובץ וכותרת",
    enableNeedKey: "הוסף קודם מפתח API למטה",
    keySection: "מפתח API",
    keyHelp: "צור מפתח חינמי תחת API Consumers באתר opensubtitles.com. נשמר באחסון מאובטח.",
    testAndSave: "בדוק ושמור מפתח",
    recheck: "בדוק שוב",
    removeKey: "הסר מפתח",
    testing: "בודק",
    accountSection: "חשבון",
    modeKeyOnly: "מפתח בלבד · 5 ליום",
    modeAccount: "חשבון חינמי · 20 ליום",
    anonNote: 'Without signing in, you get 5 downloads a day.',
    passwordNote: "מוחלף פעם אחת בטוקן ל-24 שעות. הסיסמה שלך אף פעם לא נשמרת.",
    signIn: "היכנס",
    signingIn: "נכנס",
    signOut: "התנתק",
    quotaSection: "המכסה של היום",
    useForAutoTitle: "השתמש לכתוביות אוטומטיות",
    useForAutoSubtitle: "מוריד התאמות מדויקות עד המגבלה היומית שלך.",
    privacyCaption:
      "החיפוש שולח ל-OpenSubtitles שמות קבצים וטביעת אצבע של 64 KB מסרטונים שהסתיימו. שמות שהקלדת לא שולחים טביעת אצבע.",
    banners: {
      rejectedTitle: "OpenSubtitles לא קיבל את המפתח הזה",
      rejectedBody: "הדבק אותו שוב או צור מפתח consumer חדש ב-opensubtitles.com.",
      badCredentialsTitle: "לא ניתן היה להיכנס",
      badCredentialsBody: "בדוק את שם המשתמש והסיסמה שלך ב-OpenSubtitles ונסה שוב.",
      exhaustedTitle: "ניצלת את הורדות OpenSubtitles של היום",
      exhaustedBody: (time: string) => `עוד ב-${time}. החיפוש עדיין עובד בלי הורדה.`,
      offlineTitle: "לא ניתן היה להגיע ל-OpenSubtitles",
      offlineBody: "בדוק את החיבור ובדוק שוב.",
      tokenExpiredTitle: "ההתחברות ל-OpenSubtitles פגה",
      tokenExpiredBody: "היכנס שוב כדי להשתמש ב-20 ההורדות היומיות שלך.",
      saveFailedTitle: "לא ניתן היה לשמור את המפתח בטלפון הזה",
      saveFailedBody: "נסה שוב.",
    },
    sheet: {
      rejectedTitle: "OpenSubtitles לא קיבל את המפתח הזה",
      quotaUsedUp: (time: string) => `מכסת ההורדות של OpenSubtitles נגמרה עד ${time}`,
      openSettings: "פתח הגדרות",
      quotaLeft: (remaining: number, limit: number) => `OpenSubtitles · נשארו ${remaining} מתוך ${limit} להיום`,
    },
  },
} as const;
// endregion subtitle settings

// region new-feature highlight
export const highlightCopy = {
  notNow: "לא עכשיו",
  allNotes: "כל הערות המהדורה",
  footer: "אפשר לכבות את אלה ב\"הגדרות ← עדכונים\"",
  settingTitle: "הצג תכונות חדשות אחרי עדכונים",
  settingSubtitle: 'A short card after a big update.',
} as const;
// endregion new-feature highlight

// region network advanced
/** app/settings/network.tsx, app/settings/network-advanced.tsx, components/settings/NetworkRestartBanner.tsx, utils/networkStatus.ts */
export const networkAdvancedCopy = {
  rowTitle: "מתקדם",
  rowSubtitle: 'Port, encryption, proxy, peer finding and blocked addresses.',
  pageTitle: "רשת מתקדמת",
  restartTitle: "הפעל מחדש את מנוע ההורדות כדי להחיל את השינויים",
  restartAction: "הפעל מחדש",
  restarting: "מפעיל מחדש…",
  restarted: "מנוע ההורדות הופעל מחדש.",
  restartFailed: "לא ניתן היה להפעיל מחדש את מנוע ההורדות. נסה שוב.",
  noFile: "לא נבחר קובץ",
  unreadable: "לא ניתן היה לקרוא את רשימת החסימה",
  rules: (count: number) => (count === 1 ? "כלל אחד" : `${toName(count)} כללים`),
  // Peer connection encryption. Each choice says what it costs; the note is true for all three.
  encryptionTitle: "הצפן חיבורי peers",
  encryptionPrefer: "כשאפשר",
  encryptionPreferDetail: 'Encrypts when the other side can. Unencrypted connections can still be spotted.',
  encryptionRequire: "תמיד",
  encryptionRequireDetail: "Skips peers that can't encrypt. Some torrents may find no one.",
  encryptionOff: "כבוי",
  encryptionOffDetail: "Never encrypts. Some peers won't connect.",
  encryptionCaption: "מקשה על הספק שלך לזהות תעבורת torrent.",
  encryptionNote: "It doesn't hide what you download or your address from peers. Use a VPN for that.",
} as const;
// endregion network advanced

// region boost
/** components/settings/BoostCard.tsx, components/transfers/BoostStrip.tsx, components/transfers/DownloadStats.tsx. The notification's words live in Kotlin. */
export const networkCopy = {
  boost: {
    header: "מצב Boost",
    title: "מצב Boost",
    subtitle: "השתמש ב-Wi-Fi ובנתונים ניידים יחד להורדות מהירות יותר.",
    caption: 'Uses more battery. Stops at your limit, while roaming and on a VPN.',
    limitLabel: "מגבלת נתונים ניידים",
    noLimit: "ללא מגבלה",
    limitRange: "בחר בין 50 MB ל-1 TB.",
    limitAmountLabel: "כמות מגבלת הנתונים הניידים",
    limitUnitLabel: (unit: string) => `יחידה: ${unit}. הקש כדי לשנות.`,
    periodLabel: "ספור נתונים שנוצלו",
    perDay: "ליום",
    perMonth: "לחודש",
    monthStartTitle: "החודש מתחיל ב",
    monthStartSheetTitle: "החודש מתחיל ב",
    monthStartSheetBody: 'The day your plan renews, from 1 to 31.',
    monthStartInvalid: "הזן מספר שלם מ-1 עד 31.",
    chargingTitle: "רק בזמן טעינה",
    chargingSubtitle: "מצב Boost מושהה כשהטלפון לא נטען.",
    usedDay: "נוצל היום",
    usedMonth: "נוצל החודש",
    reset: "אפס ספירה",
    disabledVpnOnly: "מצב Boost לא יכול לפעול כש\"הורד רק דרך VPN\" פועל.",
    disabledProxy: "מצב Boost לא יכול לפעול כשמוגדר proxy.",
    disabledWifiOnly: "מצב Boost לא יכול לפעול כש\"Wi-Fi בלבד\" פועל.",
    sheetTitle: "להפעיל מצב Boost?",
    sheetBody: "מצב Boost משתמש בנתונים הניידים שלך ובעוד סוללה בזמן שהוא פועל. הוא נעצר במגבלה שלך אם קבעת אחת, בזמן נדידה ובזמן שה-VPN פועל.",
    sheetNote: "חלק מהאתרים עובדים רק בחיבור אחד. אלה נשארים ב-Wi-Fi.",
    sheetConfirm: "הפעל",
    sheetCancel: "ביטול",
    stripOn: "מצב Boost פועל",
    stripStarting: "מצב Boost מתחיל",
    stripWaiting: "ממתין לנתונים ניידים",
    stripUnavailable: "נתונים ניידים לא זמינים",
    stripUnavailableLine: "הפעל נתונים ניידים עבור מצב Boost.",
    stripMobileFailing: "הנתונים הסלולריים לא מצליחים להגיע לשרת",
    stripMobileFailingLine: "ה-Wi-Fi ממשיך לעבוד. מצב Boost ממשיך לנסות.",
    stripPaused: "מצב Boost מושהה",
    stripLimitDay: (size: string) => `ניצלת את ה-${size} של היום. Wi-Fi ממשיך.`,
    stripLimitMonth: (size: string) => `ניצלת את ה-${size} של החודש. Wi-Fi ממשיך.`,
    stripVpn: "מצב Boost כבוי בזמן שה-VPN פועל",
    stripVpnLine: "ה-VPN שלך שומר על הכתובת שלך מוסתרת.",
    stripRoaming: "מצב Boost כבוי בזמן נדידה",
    stripHot: "הטלפון שלך חם. מצב Boost חוזר כשהוא יתקרר.",
    stripBatterySaver: "חיסכון בסוללה פועל.",
    stripCharging: "מצב Boost פועל רק בזמן טעינה.",
    stripDataSaver: "מצב Boost כבוי",
    stripDataSaverLine: "חוסך הנתונים פועל עבור Maglev.",
    stop: "עצור",
    changeLimit: "שנה מגבלה",
    openSettings: "פתח הגדרות",
    onMobileData: "בנתונים ניידים",
    connectionsOnMobile: (n: number) => `${n} בנתונים ניידים`,
    oneConnection: "האתר הזה עובד בחיבור אחד, ולכן הוא נשאר ב-Wi-Fi.",
  },
} as const;
// endregion boost

/** The browser's ⋮ page menu: icon-row labels and the Site settings row. */
export const pageMenuCopy = {
  forward: "קדימה",
  /** The icon row's Files: opens the found-files list, with the count once something is found. */
  files: (n: number) => (n > 0 ? `Files · ${n}` : 'Files'),
  /** The icon row's switch for "Blocking on this site", lit while it is on. */
  blockAds: 'Block ads',
  reload: "טען מחדש",
  stop: "עצור",
  bookmark: "סימנייה",
  share: "שתף",
  desktopSite: "אתר שולחני",
  siteSettings: "הגדרות אתר",
  browserSettings: "הגדרות דפדפן",
  closeBrowser: "סגור דפדפן",
  adsBlocked: "החסימה פועלת",
  adsAllowed: "החסימה כבויה",
  /** "Reload without blocking": this visit only. */
  reloadWithout: "טען מחדש בלי חסימה",
  reloadWithoutLine: "למקרה שהדף נראה שבור.",
  reloadWith: "טען מחדש עם חסימה",
  reloadWithLine: "החסימה כבויה לביקור הזה.",
  /** The note at the bottom of an exempt page. */
  visitOff: "החסימה כבויה לביקור הזה",
  visitOn: "הפעל אותה שוב",
  popupsSummary: (mode: 'Ask' | 'Allow' | 'Block') => `חלונות קופצים: ${{ Ask: 'שאל', Allow: 'אפשר', Block: 'חסום' }[mode]}`,
  blockedHere: (n: number | string) => `${n} נחסמו כאן`,
} as const;

/** The Site settings sheet: opens from the ⋮ menu and from the padlock in the address bar. */
export const siteSheetCopy = {
  title: "הגדרות אתר",
  secure: "חיבור מאובטח",
  notSecure: "לא מאובטח",
  adsSection: "פרסומות ומעקבים",
  adsToggle: "חסימה באתר הזה",
  adsOff: "כבוי. פרסומות ומעקבים נטענים כאן.",
  popupsSection: "חלונות קופצים והפניות",
  blockedOnPage: (n: number | string) => `${n} נחסמו בדף הזה`,
  ask: "שאל",
  allow: "התר",
  block: "חסום",
  askHint: "כרטיס שואל לפני שחלון קופץ נפתח.",
  allowHint: "חלונות קופצים מהאתר הזה נפתחים בלשונית חדשה.",
  blockHint: "חלונות קופצים מהאתר הזה אף פעם לא נפתחים.",
  redirectToggle: "חסום הפניות אוטומטיות",
  redirectHint: "מונע מהאתר הזה להעביר אותך לאתר אחר מעצמו.",
  redirectBlocked: "הפניה נחסמה",
  redirectChoices: "הפניות שנחסמו",
  redirectUnavailable: "פתיחה מחדש לא זמינה",
  redirectFrom: (host: string) => `מ-${host}`,
  redirectOpenOnce: "פתח פעם אחת",
  redirectApp: "אפליקציה אחרת",
  clear: "נקה נתונים של האתר הזה",
  padlockLabel: "הגדרות אתר",
} as const;

/**
 * The browser's blocked page: a filter list blocks the whole address (a scam site, a tracking redirect), or the first
 * filter engine never came. What was stopped, why in one plain sentence, and two ways out.
 */
export const blockedPageCopy = {
  siteTitle: "Maglev עצר את האתר הזה",
  linkTitle: "Maglev עצר את הקישור הזה",
  /** Lists of trackers: the page is a tracking link on the way somewhere else. */
  trackerBody: (host: string, list: string) => `הקישור הזה עובר דרך ${host}, שנמצא ב-${list}, רשימה של אתרים שעוקבים אחריך.`,
  scamBody: (host: string, list: string) => `${host} נמצא ב-${list}, רשימה של אתרים הידועים בהונאות ובנוזקות.`,
  adBody: (host: string, list: string) => `${host} נמצא ב-${list}, רשימה של כתובות פרסומות ומעקבים.`,
  unknownBody: (host: string) => `${host} נמצא באחת מרשימות הסינון שלך.`,
  openOnce: "אם אתה יודע שזה בטוח, אפשר לפתוח אותו הפעם.",
  goBack: "חזור",
  openAnyway: "פתח בכל זאת",
  couldntStartTitle: "החסימה לא הצליחה להתחיל",
  couldntStartBody: "Maglev לא הצליח להכין את חסימת הפרסומות, ולכן לא פתח את הדף בלעדיה.",
  tryAgain: "נסה שוב",
} as const;

/** The browser's own page for a load that failed. A title that says what happened, one line on what to do, Try again. */
export const loadErrorCopy = {
  notFound: { title: "לא ניתן למצוא את האתר", body: "בדוק אם יש שגיאת הקלדה בכתובת ונסה שוב." },
  redirectNotFound: { title: "לא ניתן למצוא את יעד הקישור", body: "האתר העביר אותך לכתובת שאינה קיימת." },
  offline: { title: "אין חיבור", body: "בדוק את ה-Wi-Fi או את הנתונים הסלולריים, ונסה שוב." },
  timeout: { title: "לאתר לקח יותר מדי זמן להגיב", body: "ייתכן שהאתר איטי או לא זמין. נסה שוב בעוד רגע." },
  refused: { title: "לא ניתן להתחבר לאתר הזה", body: "האתר לא קיבל את החיבור. ייתכן שהוא לא זמין." },
  other: { title: "לא ניתן היה לפתוח את הדף", body: "משהו מנע את טעינת הדף. נסה שוב." },
  tryAgain: "נסה שוב",
  goBack: 'Go back',
} as const;

/** Detail screens: when a download was added and when it finished. Unknown times hide their row. */
export const timeRowsCopy = {
  started: "התחיל",
  finished: "הסתיים",
} as const;

/** Search: the Custom size sheet under the size slider. */
export const customSizeCopy = {
  button: "גודל מותאם",
  title: "גודל מותאם",
  subtitle: "קבצים בגודל לא ידוע תמיד מוצגים.",
  smallest: "הקטן ביותר",
  largest: "הגדול ביותר",
  noMinimum: "ללא מינימום",
  noMaximum: "ללא מקסימום",
  clearSmallest: "נקה את הקטן ביותר",
  clearLargest: "נקה את הגדול ביותר",
  smallestUnit: "יחידה לקטן ביותר",
  largestUnit: "יחידה לגדול ביותר",
  apply: "החל",
  cancel: "ביטול",
  removeChip: "הסר סינון גודל",
  errors: {
    bad: "הזן מספר, כמו 1.5",
    over: "זה יותר מ-1024 TB",
    zero: "הגדול ביותר חייב להיות יותר מ-0",
    order: "הקטן ביותר חייב להיות קטן מהגדול ביותר",
  },
} as const;

/** Playlists: the Choose videos screen, its result list and the lines on Transfers. */
export const PLAYLIST_COPY = {
  title: "בחר סרטונים",
  reading: "קורא את רשימת ההשמעה…",
  readFailedTitle: "לא ניתן היה לקרוא את רשימת ההשמעה הזו",
  tryAgain: "נסה שוב",
  /** On a finished playlist: runs only the videos that failed again, in the same list. */
  tryAgainFailed: (n: number) => `נסה שוב עבור ${n} failed`,
  back: "חזרה",
  picked: (n: number, total: number) => `${n} מתוך ${total} נבחרו`,
  showingFirst: (shown: number, total: number) => `מציג את ה-${shown} הראשונים מתוך ${total}`,
  selectAll: "בחר הכול",
  clear: "נקה",
  pickRange: "בחר טווח",
  rangeTitle: "בחר טווח",
  from: "מ",
  to: "עד",
  pickThese: "בחר אותם",
  rangeHelper: "מתווסף למה שכבר נבחר.",
  rangeError: (total: number) => `השתמש במספרים מ-1 עד ${total}, כשהשדה "מ" קודם.`,
  loadMore: "טען עוד 100",
  loadingMore: "טוען…",
  qualityLabel: "איכות לכולם",
  qualities: { best: "הטובה ביותר", '720p': '720p', '480p': '480p', audio: "שמע בלבד" },
  unavailable: "אי אפשר להוריד",
  pickAtLeastOne: "בחר לפחות סרטון אחד",
  download: (n: number) => `הורד ${n} ${n === 1 ? 'סרטון' : 'סרטונים'}`,
  /** One add takes this many videos (the engine keeps the same cap), so a long playlist goes in several adds. */
  addLimit: 500,
  /** Shown under the picks when more than `addLimit` are picked: the first ones go in, the rest wait for another add. */
  capNote: (limit: number, picked: number) =>
    `רק ${limit.toLocaleString('en-US')} הסרטונים הראשונים מתוך ${picked.toLocaleString('en-US')} נוספים בבת אחת. בחר את השאר שוב אחר כך.`,
  starting: "מתחיל…",
  startFailed: "לא ניתן היה להתחיל את הרשימה. נסה שוב.",
  /** A queue that is running: `at` is the video being added. */
  adding: (at: number, total: number) => `מוסיף ${at} מתוך ${total}…`,
  stopAdding: "הפסק להוסיף",
  stopping: "עוצר…",
  resultsTitle: "תוצאות",
  done: "סיום",
  gone: "הרשימה הזו כבר לא כאן.",
  results: {
    added: "נוסף",
    duplicate: "כבר ב-Maglev",
    timeout: "לקח יותר מדי זמן",
    no_space: "לא נוסף: האחסון מלא",
    stopped: "לא נוסף: עצרת אותו",
    /** An entry that never ran because the list stopped itself. The queue card's line is `signInCopy.queueListStoppedLine`. */
    listStopped: "הרשימה נעצרה",
    waiting: "ממתין",
    reading: "קורא…",
    adding: "מוסיף…",
  },
  /**
   * The line on Transfers and the top of the result list once a queue has ended. `added` is only what this queue added;
   * `already` is what was in Maglev before, said apart so adding the same list again never reads as new downloads.
   */
  summary: {
    done: (added: number, total: number, notAdded: number, already = 0) =>
      `Added ${added} of ${total}.${already > 0 ? ` ${already} already in Maglev.` : ''}${notAdded > 0 ? ` ${notAdded} couldn't be downloaded.` : ''}`,
    full: (added: number, total: number, already = 0) =>
      `Storage full. Added ${added} of ${total}.${already > 0 ? ` ${already} already in Maglev.` : ''}`,
    stopped: (added: number, total: number, already = 0) =>
      `Stopped. Added ${added} of ${total}.${already > 0 ? ` ${already} already in Maglev.` : ''}`,
  },
  showDetails: "הצג פרטים",
  dismiss: "סגור",
  openJob: "פתח",
  jobWaiting: "ממתין להתחלה…",
  jobReading: "קורא את הסרטון…",
  jobAdding: "מוסיף ל-Maglev",
  jobFailedTitle: "לא ניתן היה להוסיף את הסרטון",
  /** On a job's banner while it waits, reads or adds: stops it. */
  cancelJob: "ביטול",
} as const;

/** The same screen on a music site's album or set: songs, not videos. Only the words that name the items differ. */
const PLAYLIST_SONGS_COPY = {
  ...PLAYLIST_COPY,
  title: "בחר שירים",
  reading: "קורא את הרשימה…",
  readFailedTitle: "לא ניתן היה לקרוא את הרשימה",
  pickAtLeastOne: "בחר לפחות שיר אחד",  download: (n: number) => `Download ${n} ${n === 1 ? "שיר" : "שירים"}`,
  capNote: (limit: number, picked: number) =>
    `Only the first ${limit.toLocaleString('en-US')} of ${picked.toLocaleString('en-US')} שירים מתווספים בכל פעם. בחר את השאר שוב לאחר מכן.`,
} as const;

/** The Choose videos words for a video list, or the song words for a music list. */
export function playlistCopy(music: boolean): typeof PLAYLIST_COPY | typeof PLAYLIST_SONGS_COPY {
  return music ? PLAYLIST_SONGS_COPY : PLAYLIST_COPY;
}

// region sign-in
/**
 * Sign-in for video sites: every word a screen shows about it. Built from codes only (never an engine message or a
 * code string); the card's and the notifications' copy is `share/QuickShareText.kt`, mirrored in
 * `quickShareCopy.video.errorTitles`. `{site}` in the spec is the `site` argument, `{n}` a count.
 */
export const signInCopy = {
  needsTitle: "הסרטון הזה דורש את החשבון שלך",
  needsTitleShort: "דורש את החשבון שלך",
  needsBody: (site: string) => `${site} מציג את הסרטון הזה רק למי שמחובר.`,
  signInTo: (site: string) => `היכנס ל-${site}`,
  signInToCaption: "פותח את הדפדפן של Maglev. חזור לכאן כשתסיים.",
  tryWithAccount: "נסה שוב עם החשבון שלי",
  signedInTo: (site: string) => `מחובר ל-${site}`,
  anotherAccount: "היכנס עם חשבון אחר",
  otherWays: "השתמש בקובץ עוגיות",
  otherWaysCaption: "לאתרים שלא מאפשרים כניסה כאן",
  askNextTime: (site: string) => `להשתמש בחשבון שלך ב-${site} אוטומטית בפעם הבאה?`,
  yes: "כן",
  no: "לא",
  ytRisk: "שימוש בחשבון שלך להורדות רבות עלול לגרום ל-YouTube להגביל או לחסום אותו.",
  optionsRow: "החשבון שלך",
  optionsDontUse: "אל תשתמש",
  optionsUse: "השתמש בחשבון שלי",
  checkingAgain: "בודק את הסרטון שוב…",
  tabBar: "התחברת? חזרה לסרטון",
  tabNotPrivate: "הלשונית הזו לא פרטית, ולכן אתה נשאר מחובר. הלשוניות הפרטיות שלך נשארות פרטיות.",
  privateSignInTitle: "הגלישה הפרטית פועלת",
  privateSignInBody: "בטלפון הזה, ההתחברות נמשכת רק עד שתצא מהדפדפן.",
  openSettings: "פתח הגדרות",
  close: "סגור",
  tryAgain: "נסה שוב",
  openCookiesFile: "פתח קובץ עוגיות",
  queueUseAccount: (n: number) => `השתמש בחשבון שלי עבור ${n} הסרטונים האלה`,
  queueNextTime: (site: string) => `השתמש בו גם ב-${site} בפעם הבאה`,
  queueTryWithAccount: "נסה את אלה עם החשבון שלי",
  queueListStopped: "הרשימה נעצרה",
  queueListStoppedLine: (reason: string) => `הרשימה נעצרה. ${reason}`,
  queueNeedAccount: (n: number) => `${n} דורשים את החשבון שלך`,
  queueRetryFailed: "לא ניתן היה להריץ אותם שוב.",
  queueStopAccount: "הפסק להשתמש בחשבון שלי",
  /** Why a queue stopped itself, by the code that stopped it (`VideoQueue.listStoppedBy`). */
  listStoppedReasons: {
    SITE_RATE_LIMITED: "YouTube מגביל את החשבון שלך לעד שעה.",
    SIGN_IN_PRIVATE: "הגלישה הפרטית פועלת.",
    SIGN_IN_FILE_UNREADABLE: "ייבא שוב את קובץ העוגיות.",
    SIGN_IN_BROWSER_UNSUPPORTED: "הדפדפן של Maglev לא יכול לשתף את ההתחברות שלו בטלפון הזה.",
  },
  listStoppedRateLimited: (site?: string | null) =>
    site && site !== 'youtube.com'
      ? `${site} מגביל כרגע את החשבון או את החיבור שלך.`
      : 'YouTube מגביל את החשבון שלך לעד שעה.',
  listStoppedNotSignedIn: (site: string) => `Maglev לא מחובר ל-${site}.`,
  settingsRow: "אתרים שמשתמשים בחשבון שלך",
  settingsRowNone: "אין עדיין",
  settingsRowMore: (site: string, n: number) => `${site} ועוד ${n} more`,
  pageIntro:
    'Used only when a video needs it, for that site only. The downloader gets a copy of your sign-in, deleted after.',
  /** The status word of a site's row (`SignInStatusWord`). */
  status: {
    signedIn: 'Signed in',
    notSignedIn: 'Not signed in',
    signedInHere: 'Signed in here',
    notSignedInYet: 'Not signed in yet',
    file: 'Uses your cookies file',
    private: 'Turn off private browsing to use it',
  },
  addSite: "הוסף אתר",
  siteField: "אתר",
  add: "הוסף",
  siteBad: "זה לא אתר ש-Maglev יכול להשתמש בו עם החשבון שלך. נסה משהו כמו youtube.com.",
  stopUsing: "הפסק להשתמש בחשבון שלי",
  removeTitle: (site: string) => `להפסיק להשתמש בחשבון שלך ב-${site}?`,
  removeKeep: "הישאר מחובר",
  removeSignOut: "התנתק גם מהחשבון",
  /** Screen readers hear what each short button does to the account. */
  removeKeepLabel: "הפסק להשתמש בחשבון אבל הישאר מחובר",
  removeSignOutLabel: "הפסק להשתמש בחשבון וגם התנתק ממנו",
  cancel: "ביטול",
  removeSignOutCaption: (site: string) => `מנתק אותך גם מ-${site} בדפדפן של Maglev.`,
  removeSignOutCaptionGoogle: "מנתק אותך גם מ-YouTube ומ-Google (גם Gmail) בדפדפן של Maglev.",
  otherIntro:
    "אם אתר לא מאפשר לך להיכנס בדפדפן של Maglev, אפשר להביא את ההתחברות שלך ממחשב כקובץ עוגיות.",
  otherStep1: "במחשב, היכנס לאתר ב-Chrome או ב-Firefox.",
  otherStep2: "השתמש בתוסף דפדפן ששומר קובץ \"cookies.txt\".",
  otherStep3: "שלח את הקובץ לטלפון והקש על \"ייבא\" כאן.",
  importRow: "ייבא קובץ עוגיות",
  importCaption: "Maglev שומר אותו מוצפן בטלפון הזה ולעולם לא מגבה אותו.",
  fileRow: "קובץ עוגיות",
  /** `list` is up to three sites joined with commas and "and", then "and {n} more"; `date` is the short date (2 Dec). */
  fileCovers: (list: string, date: string) => `מכסה ${list}. יובא ${date}.`,
  fileUnreadable: "ייבא שוב את קובץ העוגיות",
  imported: (n: number) => `יובאו עוגיות עבור ${n} ${n === 1 ? 'אתר' : 'אתרים'}.`,
  /** The inline line under Import, by the code Kotlin answered. */
  importErrors: {
    COOKIES_FILE_UNREADABLE: "Maglev לא הצליח לפתוח את הקובץ הזה.",
    COOKIES_FILE_TOO_BIG: "הקובץ הזה גדול מדי לקובץ עוגיות.",
    COOKIES_FILE_JSON: "זה קובץ עוגיות JSON. ייצא אותו במקום זאת כ-cookies.txt (פורמט Netscape).",
    COOKIES_FILE_NOT_NETSCAPE: "זה לא קובץ cookies.txt. ייצא אותו בפורמט Netscape.",
    COOKIES_FILE_EMPTY: "בקובץ הזה אין עוגיות ש-Maglev יכול להשתמש בהן. ייתכן שהן פגו.",
    /** The engine could not save a good file just now, or answered a code this screen doesn't know. */
    SAVE_FAILED: "Maglev לא הצליח לשמור אותו כרגע. נסה שוב.",
  },
  replace: "החלף",
  removeFile: "הסר",
  ytRotation:
    "ב-YouTube, ייצא מחלון פרטי: היכנס, עבור אל youtube.com/robots.txt באותה לשונית, ייצא, ואז סגור את החלון. אחרת YouTube מנתק את העותק.",
  privateOffTitle: "לכבות גלישה פרטית?",
  privateOffBody:
    "הפעולה תנתק אותך מכל האתרים בדפדפן של Maglev.",
  privateOffYes: "כבה",
  privateOffNo: "השאר פעיל",
  /** A title by code, for the screens (the card's shorter ones are `quickShareCopy.video.errorTitles`). */
  titles: {
    SITE_NEEDS_LOGIN: "הסרטון הזה דורש את החשבון שלך",
    SITE_SIGN_IN_REFUSED: "החשבון שלך לא יכול לצפות בזה",
    SITE_BLOCKED_WITH_SIGN_IN: "YouTube חסם אותו",
    SITE_RATE_LIMITED: "יותר מדי סרטונים לעכשיו",
    SIGN_IN_PRIVATE: "הגלישה הפרטית פועלת",
    SIGN_IN_BROWSER_UNSUPPORTED: "אי אפשר להשתמש בדפדפן של Maglev",
    SIGN_IN_MISSING: "הסרטון הזה דורש את החשבון שלך",
    SIGN_IN_FILE_UNREADABLE: "ייבא שוב את קובץ העוגיות",
    SIGN_IN_UNAVAILABLE: "לא ניתן היה להשתמש בחשבון שלך",
  },
  notInCookiesFile: "לא נמצא בקובץ העוגיות שלך",
} as const;
// endregion sign-in

/**
 * The title of the error card when reading a video's options fails, by what went wrong: a slow site is not an
 * unusable link, and a missing video is not an outdated reader. Other codes get the general title.
 */
export function videoReadErrorTitle(code: string | null | undefined, post = false): string {
  switch (code) {
    case 'NETWORK':
      return 'אין חיבור לאינטרנט';
    case 'READ_TIMEOUT':
      return "האתר לקח יותר מדי זמן";
    case 'SITE_UNAVAILABLE':
      return "הסרטון הזה לא זמין";
    case 'SITE_NEEDS_LOGIN':
      return signInCopy.needsTitle;
    case 'SITE_SIGN_IN_REFUSED':
    case 'SITE_BLOCKED_WITH_SIGN_IN':
    case 'SITE_RATE_LIMITED':
    case 'SIGN_IN_PRIVATE':
    case 'SIGN_IN_BROWSER_UNSUPPORTED':
    case 'SIGN_IN_FILE_UNREADABLE':
    case 'SIGN_IN_UNAVAILABLE':
      return signInCopy.titles[code];
    case 'SIGN_IN_MISSING':
      return signInCopy.needsTitle;
    case 'SITE_PROTECTED':
      return "Maglev לא יכול לשמור את הסרטון הזה";
    case 'SITE_UPCOMING':
    case 'STREAM_LIVE':
      return "הסרטון הזה עוד לא מוכן";
    case 'SITE_NO_VIDEO':
      return "אין כאן סרטון";
    case 'SITE_SNAPCHAT_DOWN':
      return snapchatCopy.downTitle;
    case 'SITE_SNAPCHAT_STORY':
      return snapchatCopy.storyTitle;
    case 'SITE_NO_FORMAT':
    case 'SITE_STREAM_ONLY':
    case 'SITE_NOT_SUPPORTED':
      return "Maglev עוד לא יכול לשמור את זה";
    case 'VIDEO_SITES_OUTDATED':
    case 'OUTDATED':
      return "תמיכת הווידאו צריכה עדכון";
    case 'VIDEO_SITES_UNAVAILABLE':
      return "אתרי וידאו לא זמינים";
    case 'SITE_JS_ENGINE_FAILED':
      return 'לא ניתן לקרוא את YouTube במכשיר הזה';
    case 'SITE_BLOCKS_READER':
      return 'This site is blocking Maglev';
    case 'LAN_ADDRESS':
      return empty.addDownload.badLink.title;
    default:
      // A photo post is not a video: the general title names the post instead.
      return post ? "לא ניתן היה לקרוא את הפוסט הזה" : "לא ניתן היה לקרוא את הסרטון הזה";
  }
}

/** Giving a link download a new link: the row, the Change link sheet, the choice and the browser's hand-off (`specs/link-downloads`). */
export const RELINK = {
  rowTitle: "קישור",
  change: "שנה",
  copy: "העתק",
  slowHint: "איטי? נסה קישור אחר.",
  sheetTitle: "שנה קישור",
  pausedWhile: "מושהה בזמן שאתה משנה את הקישור",
  currentLink: "הקישור הנוכחי",
  copyLink: "העתק קישור",
  newLink: "קישור חדש",
  checking: "בודק את הקישור…",
  use: "השתמש בקישור הזה",
  openSettings: "פתח הגדרות",
  fromPage: "מצא אותו בדף",
  fieldLabel: "הדבק קישור חדש לאותו קובץ",
  pasteLabel: "הדבק",
  notALink: "זה לא קישור.",
  clipboardEmpty: "הלוח ריק.",
  /** The browser's banner while it waits: a short title beside Cancel, and the download's name in the line under it. */
  waitingTitle: "לחץ על הקובץ הרצוי",
  waitingBody: (name: string) => `Maglev ישתמש בקישור שלו עבור ${name}.`,
  /** Short enough to sit beside Cancel; screen readers hear the whole sentence (useForThisLabel). */
  useForThis: "השתמש בקישור הזה",
  useForThisLabel: "השתמש בקישור הזה להורדה הזו",
  heldWifi: "ממתין עד ש\"Wi-Fi בלבד\" יאפשר הורדות.",
  heldOffline: "ממתין עד שהחיבור יחזור.",
  heldVpn: "ממתין עד ש\"VPN בלבד\" יאפשר הורדות.",
  updated: "הקישור עודכן.",
  /** A pasted link the site refused, after the download's own page gave a fresh one. */
  refusedReadPage: "הקישור נדחה. במקומו נקרא קישור עדכני מהדף.",
  keepOld: "השאר את הקישור הישן",
  startOver: "התחל מחדש עם הקישור הזה",
  choiceBody: "השאר את הקישור הישן, או התחל מחדש מאפס עם הקישור הזה. התחלה מחדש מוחקת את מה שההורדה הזו צברה עד כה.",
  differentFile: "הקישור הזה הוא קובץ אחר.",
  failed: "לא ניתן היה להשתמש בקישור הזה.",
  blocked: "Maglev לא יכול לבדוק קישור כשהגדרת \"Wi-Fi בלבד\" או VPN חוסמת הורדות. נסה שוב ב-Wi-Fi, או שנה בהגדרות.",
} as const;

/** Settings › Video sites: "When you share a link", the first card on the page. */
export const videoSitesCopy = {
  shareAction: {
    label: "כשאתה משתף קישור",
    card: "הצג את הכרטיס",
    download: "הורד מיד",
    captionCard: 'Pick a quality or tap Download.',
    captionDownload: 'Uses the settings below. Playlists still open the card.',
    captionAsk: 'Video quality is Ask each time, so the card still opens.',
    captionNoNotifications: 'The card still opens until notifications are on.',
    turnOnNotifications: "הפעל התראות",
  },
  embedInVideo: {
    title: "שמור מידע נוסף בווידאו",
    caption: 'Cover, chapters and subtitles.',
  },
  playlist: {
    folders: "שמור רשימות השמעה בתיקייה נפרדת",
    foldersSubtitle: 'Albums too.',
    numbering: "מספר קבצים לפי הסדר ברשימה",
    numberingSubtitle: 'Example: 01 - Title',
  },
} as const;

/** Needs your choice when a bigger file with the same name is already in the torrent's folder. Adding it there would cut that file short. */
export const longerFileCopy = {
  title: "קובץ באותו שם כבר כאן והוא גדול מזה.",
  body: "Maglev לא נגע בו, כך שדבר לא אבד. בחר תיקייה אחרת להורדה הזו.",
} as const;

/**
 * The sheets for files that are already in the folder: a torrent's files from another app, files that were there and
 * don't match, files Maglev can't use, and the file-link and video versions. One idea per sheet: a short title, at most
 * one line, short buttons that say what happens, anything more behind Details. No "provider", "hash", "piece" or "SAF".
 */
export const existingFilesCopy = {
  // The card's lead for the first minute after files that were already there were counted.
  readyLead: (ready: number, toGo: number) => `${ready} מוכנים · ${toGo} נותרו`,
  filesHere: {
    title: (n: number) => (n === 1 ? "קובץ אחד כבר כאן" : `${n} קבצים כבר כאן`),
    // Both sentences stay true whoever saved the files: nothing differing is ever changed without asking.
    detailsContinue: "אפליקציה אחרת שמרה אותם. Android יבקש ממך לפתוח את התיקייה הזו עבור Maglev. קבצים שונים לא משתנים אף פעם בלי לשאול.",
    detailsNoAccess: "אפליקציה אחרת שמרה אותם, ולכן Maglev לא יכול לפתוח אותם. תיקייה חדשה משאירה אותם כמות שהם.",
    // The picker gave a folder that doesn't hold the torrent's folder: it opens again, and this says which to pick.
    pickFolder: (name: string) => `בחר את ${name}.`,
    // Continue couldn't start the copy at all.
    failed: "לא ניתן היה להתחיל לבדוק את הקבצים האלה. נסה שוב.",
  },
  differ: {
    title: (n: number) => (n === 1 ? "קובץ אחד שונה" : `${n} קבצים שונים`),
    more: (n: number) => `ועוד ${n}`,
    // Another app made the file again while Maglev swapped its copy in, so Maglev's copy was saved under a new name.
    keptAside: (names: string) => `העותק של Maglev נשמר כ-${names}`,
  },
  cantUse: {
    title: "אי אפשר להשתמש בקבצים האלה",
    space: (more: string) => `אין מספיק מקום · חסרים ${more}`,
    access: "אין גישה לתיקייה הזו",
    removed: "האחסון הוסר",
  },
  buttons: {
    continue: "המשך",
    newFolder: "תיקייה חדשה",
    notNow: "לא עכשיו",
    skip: "דלג עליהם",
    replace: "החלף",
    keep: "השאר את הקובץ",
    again: "הורד שוב",
    startOver: "התחל מחדש",
  },
  checking: {
    title: "בודק קבצים",
    bar: (done: string, total: string) => `${done} מתוך ${total} נבדקו`,
    notHere: (n: number) => (n === 1 ? "קובץ אחד" : `${n} קבצים`),
    ready: "מוכן",
    different: "שונה",
    checking: "בודק",
    waiting: "ממתין",
    toDownload: "לא כאן",
    cancel: "ביטול",
  },
} as const;

/** Audio defaults (Settings › Video sites) and the Audio section of Download options. Codec names stay; nothing else is jargon. */
export const audioCopy = {
  qualityLabel: "איכות שמע",
  qualityCaption: 'Or the closest one below it.',
  qualities: {
    best: "הטובה ביותר",
    '160': "עד 160 kbps",
    '128': "עד 128 kbps",
    '96': "עד 96 kbps",
    '64': "עד 64 kbps",
    smallest: "הקטנה ביותר",
  },
  formatLabel: "פורמט שמע",
  formatCaption: "Original keeps the site's file. M4A and MP3 play everywhere.",
  formats: { best: "איכות הטובה ביותר", original: "מקורי", opus: 'Opus', m4a: 'M4A', mp3: 'MP3' },
  mp3Label: "קצב סיביות של MP3",
  mp3Caption: 'Above the source, a file gets bigger, not better.',
  lyricsLabel: "מילות שירים",
  lyricsCaption: 'Saves lyrics with the song.',
  /** The second line under the Lyrics toggle: exactly what leaves the phone (see LyricsStaging.kt). */
  lyricsSent: 'If the site has none or is slow, looks them up online by title, artist, album and length. Not for private videos.',
  mp3Rates: { variable: "משתנה", '320': '320 kbps', '256': '256 kbps', '192': '192 kbps', '128': '128 kbps', '96': '96 kbps' },
  /** Download options: the section titles above the ladder, the format chips and the MP3 chips. */
  soundQuality: "איכות צליל",
  format: 'Format',
  mp3Bitrate: "קצב סיביות של MP3",
  /** The lead of a Transfers row while the sound is being converted. */
  makingMp3: "יוצר MP3…",
  makingOpus: "יוצר את קובץ ה-Opus…",
  /** The MP3 is set above what the site's sound has, so it only gets bigger. */
  mp3Above: (kbps: number) => `גבוה מהמקור (${kbps} kbps): גדול יותר, לא טוב יותר`,
} as const;

/** Download notifications: the menu row that gives one download its own notification, and Stop Maglev (the row in Settings and in the Transfers menu, and its confirmation). */
export const notificationsCopy = {
  downloadsTitle: "תצוגת הורדות בהתראות",
  summaryTitle: "סיכום אחד",
  summaryBody: 'One notification and one bar for everything.',
  eachTitle: "אחת לכל הורדה",
  eachBody: 'Each with its own bar, Pause and Cancel. Up to 5.',
  bigTitle: "התראה נפרדת להורדות גדולות",
  bigBody: "הורדות מעל 1 GB מקבלות התראה משלהן.",
  followTitle: "הצג בהתראות",
  followBody: "מקבלת התראה משלה עד שהיא מסתיימת.",
  stopTitle: "עצור את Maglev",
  stopBody: "עוצר כל הורדה וסוגר את Maglev.",
  stopConfirmTitle: "לעצור את Maglev?",
  stopConfirmBody: "ההורדות נשארות עצורות עד שתפתח את Maglev שוב.",
  stopConfirmAction: "עצור",
  stopFailed: "לא ניתן היה לעצור את Maglev. נסה שוב.",
  stopRetry: "נסה שוב",
} as const;

/**
 * Sample words for the drawn notification previews in Settings → Notifications. They copy the real lines built in
 * modules/maglev-engine/android/src/main/java/com/maglev/engine/service/DownloadNoticeText.kt (severalTitle,
 * everyOwnTitle, oneText, EACH_HAS_OWN, and the PAUSE, CANCEL, PAUSE_ALL and STOP_MAGLEV labels). Names and numbers
 * are made up, never live data. With several downloads the real summary has no text line: its expanded view lists
 * one "name · percent" row per file, so the preview does the same.
 */
export const notificationPreviewCopy = {
  summaryTitle: "4 בהורדה · 12.4 MB/s · נותרו כ-4 דק׳",
  bigSummaryTitle: "2 בהורדה · 9.1 MB/s · נותרו כ-3 דק׳",
  files: [
    { file: 'Holiday video.mp4', pct: 72, text: '72% · 5.2 MB/s' },
    { file: 'Album.zip', pct: 41, text: '41% · 3.9 MB/s' },
    { file: 'Linux.iso', pct: 18, text: '18% · 3.3 MB/s' },
    { file: 'Podcast.mp3', pct: 9, text: '9% · 1.2 MB/s' },
  ],
  pauseAll: "השהה הכול",
  stopMaglev: 'Stop Maglev',
  previewLabel: "כך זה נראה בהתראות שלך",
  pause: "השהה",
  cancel: "ביטול",
  appName: 'Maglev',
  spokenSummary: "התראה אחת מציגה את כל ההורדות הפעילות.",
  spokenSummaryBig: "התראה אחת מציגה את כל ההורדות הפעילות, ולהורדות גדולות יש התראה משלהן.",
  spokenEach: "לכל הורדה התראה משלה עם פס התקדמות נפרד.",
} as const;

/** Asked when an "Open Feeds" button is used while the Feeds tab is turned off. */
export const feedsTabOffCopy = {
  title: "כרטיסיית הפידים כבויה",
  body: "הצג את כרטיסיית הפידים כדי לראות את הפידים שלך ולהוסיף חדשים.",
  show: "הצג את כרטיסיית הפידים",
  notNow: "לא עכשיו",
} as const;

/**
 * The queue: links added with "Add to queue" wait on Transfers, under "Not started", until Start all or their own
 * Start. "Queued" already means waiting for a free slot, so it is never used for this. The share popup has its own
 * words in `quickShareCopy`.
 */
export const queueCopy = {
  addToQueue: 'Add to queue',
  added: 'Added to queue',
  view: 'View',
  /** The row's own status line, the same words as the group header above it. */
  rowStatus: 'Not started',
  groupTitle: (n: number) => `Not started · ${n}`,
  startAll: 'Start all',
  startAllLabel: (n: number) => (n === 1 ? 'Start the 1 download that has not started' : `Start all ${n} downloads that have not started`),
  /** Said when Start all could not start any row. */
  startAllFailed: "Couldn't start those. Try again.",
  /** Said when Start all left some rows: `held` ones wait for free space and start by themselves once there is room. */
  startAllPartly: (started: number, held: number, failed: number) =>
    [started > 0 ? `Started ${started}.` : '', held > 0 ? `${held} ${held === 1 ? 'waits' : 'wait'} for free space.` : '', failed > 0 ? `Couldn't start ${failed}.` : ''].filter(Boolean).join(' '),
};

/** The header menu on the Transfers tab. */
export const transfersMenuCopy = {
  title: "עוד",
  pauseAll: "השהה הכול",
  pauseAllBody: "משהה את כל ההורדות הפעילות.",
  resumeAll: "המשך הכול",
  resumeAllBody: "ממשיך את כל ההורדות המושהות.",
  select: "בחר…",
  selectBody: "בחר כמה הורדות כדי להשהות, לחדש או להסיר אותן.",
  clearFinished: "נקה הורדות שהסתיימו…",
  clearFinishedBody: "מסיר מהרשימה הורדות שהסתיימו.",
  clearFinishedNone: "עדיין אין הורדות שהסתיימו.",
  /** Beside Clear finished on the Done filter. */
  finishedCount: (n: number) => `${n} הסתיימו`,
  openFolder: "פתח את תיקיית ההורדות",
  openFolderBody: "מציג את ההורדות שלך באפליקציית הקבצים.",
  openFolderFailed: "לא ניתן היה לפתוח את תיקיית ההורדות. פתח את אפליקציית הקבצים וחפש ב-Downloads.",
  /** Shown while a message on the message bar is hidden: puts every hidden one back. */
  showHidden: (n: number) => `הצג הודעות מוסתרות (${n})`,
  showHiddenBody: "מחזיר לסרגל את ההודעות שהסתרת.",
} as const;

// ---------------------------------------------------------------------------------------------
// small touches (#531): refresh, copied, link recognised
// ---------------------------------------------------------------------------------------------
/** Pull to refresh: the word above the track while pulling, and the one word beside the still train while it works. */
export const refreshCopy = {
  pull: "משוך לרענון",
  release: "שחרר לרענון",
  checking: "בודק",
  accessibilityAction: "רענן",
  /** Spoken by the screen reader when a refresh starts and when it has finished. */
  refreshing: "מרענן",
  refreshed: "רוענן",
  failed: "לא ניתן היה לרענן. נסה שוב.",
};

/** A torrent whose downloaded files were deleted outside Maglev: the card says how many are gone, never "Done". */
export const filesMissingCopy = {
  /** The card's status line. A count of 0 means the engine hasn't counted yet. */
  lead: (n: number): string => (n === 1 ? "חסר קובץ אחד" : n > 1 ? `${n} קבצים חסרים` : "קבצים חסרים"),
  /** The card's button: it opens the torrent's page, where the choice (download them again, or pick a folder) is. */
  action: 'Fix files',
  /** Under Fix problems → Recheck files, while files are missing: a recheck downloads them again. */
  recheckHint: "קבצים חסרים יורדו שוב",
};

/** Said to screen readers when a copy button turns into a check (nothing is shown as a toast). */
export const copiedCopy = {
  link: "הקישור הועתק",
  code: (word: string) => `${word} copied`,
};

/** The line under the Add a link field: what Maglev recognised, before the person taps anything. */
export const recognisedCopy = {
  line: (what: string) => `זוהה: ${what}`,
  /** A video page: "YouTube video". Posts and songs are named by the site's own word. */
  video: (site: string) => `סרטון ב-${site}`,
  post: (site: string) => `פוסט ב-${site}`,
  song: (site: string) => `שיר ב-${site}`,
  /** A cloud share link Maglev downloads as a file: "Google Drive file", "MediaFire folder". */
  share: (site: string, folder: boolean) => `${folder ? 'תיקייה' : 'קובץ'} ב-${site}`,
  songs: (site: string) => `אלבום או רשימת השמעה ב-${site}`,
  /** A music site's artist page, which lists the artist's songs. */
  artist: (site: string) => `אמן ב-${site}`,
  /** A music site's featured page, a playlist the site curates. */
  featured: (site: string) => `רשימת השמעה ב-${site}`,
  /** Any other address. */
  other: (host: string) => `קישור אל ${host}`,
};

/** A .torrent link tapped in the browser opens Add torrent; this is the way to still keep the file itself. */
export const torrentLinkCopy = {
  opening: "פותח את ה-torrent…",
  saveFile: "שמור את קובץ ה-torrent",
  saved: "קובץ ה-torrent נשמר בהעברות.",
  alreadySaved: "קובץ ה-torrent הזה כבר בהעברות.",
  saveFailed: "לא ניתן היה לשמור את קובץ ה-torrent.",
};

/**
 * A file already in the folder when a link or video is added (the sheet on the download's page). One idea per sheet:
 * a short title, one line, buttons that say what happens. No file-system words.
 */
export const existingFile = {
  /** The card's status line, and its one button. */
  status: "הקובץ כבר כאן · בחר מה לעשות",
  choose: "בחר",
  /** Keep file on a file Maglev can't open adds nothing to Transfers; this says so. */
  keptNotice: "הקובץ שכבר היה שם נשמר.",
  failed: "לא ניתן היה לבצע את זה. נסה שוב.",
  notNow: "לא עכשיו",
  finished: {
    titleChecked: "כבר הורד",
    titleUnchecked: "אותו שם כבר כאן",
    keep: "השאר את הקובץ",
    again: "הורד שוב",
    /** What the check found, in the closed Details row. */
    detailsLink: "אותו גודל כמו הקישור, והדגימות שלו תואמות. \"הורד שוב\" שומר עותק בשם חדש.",
    detailsVideo: "אותו אורך וגודל תמונה כמו הסרטון הזה. \"הורד שוב\" שומר עותק בשם חדש.",
    detailsOther: "אפליקציה אחרת שמרה אותו, ולכן Maglev לא יכול לבדוק אותו. \"הורד שוב\" שומר עותק בשם חדש.",
    detailsOwn: "Maglev לא הצליח לבדוק אותו. \"הורד שוב\" שומר עותק בשם חדש.",
  },
  part: {
    title: "חלק כבר כאן",
    continue: "המשך",
    startOver: "התחל מחדש",
    picture: "תמונה",
    sound: "צליל",
    whole: "הורד",
    /** A stream track counts whole parts, not bytes. */
    parts: (done: number, total: number) => `${done} מתוך ${total} ${total === 1 ? "חלק" : "חלקים"}`,
    details: "Maglev שמר את החלק הזה קודם. \"התחל מחדש\" מוחק אותו ומוריד שוב.",
    // Another downloader's shorter file of the same name: Continue takes it over once the folder is allowed.
    detailsOther: "אפליקציה אחרת שמרה אותו. Android יבקש ממך לפתוח את התיקייה הזו עבור Maglev. \"התחל מחדש\" שומר עותק בשם חדש.",
  },
  details: "פרטים",
  percent: (n: number) => `${n}%`,
  height: (h: number) => `${h}p`,
};

/** The message bar above Transfers: one line for what is not one download (see handbook/designs/message-bar.md). */
export const messageBarCopy = {
  notices: {
    /** After a swipe hid one message: its Undo brings back only that one. */
    hidden: "ההודעה הוסתרה.",
    /** Once, for someone who had blocked the old Problems channel: where those notices went. */
    needsYou: "כעת תופיע התראה כשלא ניתן להוסיף סרטונים או קישורים.",
    undoFailed: "לא ניתן היה להסיר את הקישורים שהוספת. נסה שוב.",
    /** Undo was tapped after the batch's window ended (or on a list that can't be undone): nothing to try again. */
    undoEnded: "הזמן לביטול עבר. הקישורים שהוספת יישארו.",
    /** A batch or playlist where everything went in: the one toast it gets. */
    added: (n: number, batch: boolean) => {
      return n === 1 ? (batch ? 'נוסף קישור אחד.' : 'נוסף סרטון אחד.') : `נוספו ${n} ${batch ? 'קישורים' : 'סרטונים'}.`;
    },
  },
  undo: "בטל",
  tryAgain: "נסה שוב",
  openSettings: "פתח הגדרות",
  /** A batch's or playlist's line while it is being added (the folded bar's words when it leads). One link has no count. */
  adding: (done: number, total: number, noun: 'links' | 'videos' | null) =>
    total === 1 ? (noun === 'videos' ? 'מוסיף סרטון אחד' : 'מוסיף קישור אחד') : `מוסיף ${done} מתוך ${total}${noun ? ` ${noun === 'videos' ? 'סרטונים' : 'קישורים'}` : ''}`,
  /**
   * What a screen reader hears when links being added start to lead the bar: the batch's size and not how many are in
   * yet, so it is said once per batch, and a new batch leading says it again.
   */
  addingAnnounce: (total: number, noun: 'links' | 'videos') =>
    total === 1 ? (noun === 'videos' ? 'מוסיף סרטון אחד' : 'מוסיף קישור אחד') : `מוסיף ${total} ${noun === 'videos' ? 'סרטונים' : 'קישורים'}`,
  /** What a screen reader hears when Boost leads the bar, the same for every Boost state: its details are in the open bar. */
  boostAnnounce: 'Boost',
  /** The muted count after the lead's words: how many more items the bar holds. */
  more: (n: number) => `+${n}`,
  /** The bar's line while the train docks. */
  arrived: (n: number, batch: boolean) => {
    return n === 1 ? (batch ? 'נוסף קישור אחד' : 'נוסף סרטון אחד') : `נוספו ${n} ${batch ? 'קישורים' : 'סרטונים'}`;
  },
  lowSpace: "נפח אחסון נמוך",
  copiedLink: "הקישור הועתק",
  label: (n: number, line: string) => `סרגל הודעות, ${n} ${n === 1 ? 'פריט' : 'פריטים'}. ${line}`,
  openHint: "מציג את הפרטים.",
  foldHint: "מסתיר את הפרטים.",
  /** The screen reader's action on one open message, and the spoken name of its Hide button. */
  hideOne: "הסתר את ההודעה הזאת",
  /** The button on an open message that hides it without a swipe. */
  hide: 'Hide',
  /** The screen reader's action on the folded bar: it hides the message its line names. */
  hideLead: "הסתר את ההודעה בסרגל",
  /** The same action while the train plays: it ends the arrival's line ("All 8 links added"). */
  hideArrival: (line: string) => `הסתר את "${line}"`,
} as const;

/** Rows in the Transfers list for links and videos that aren't transfers yet. */
export const workRowCopy = {
  links: "קישורים",
  remove: "הסר",
  paused: 'Paused',
  resume: 'Resume',
  freeSpace: "פנה מקום",
  update: "עדכן",
  openHint: "פותח את הפרטים.",
} as const;

/** Folders in a torrent's file list: rows, the bar over them and the sort sheet. See handbook/designs/folder-view.md. */
export const folderViewCopy = {
  files: (n: number) => `${n} ${n === 1 ? 'file' : 'files'}`,
  filesOf: (k: number, n: number) => `${k} of ${n} files`,
  skipped: "דולג",
  upTitle: '..',
  backToAll: "חזור לכל הקבצים",
  backTo: (name: string) => `חזור אל ${name}`,
  upLabel: (to: string) => `עלה תיקייה אחת, חזרה אל ${to}`,
  openFolder: "פותח את התיקייה",
  folderWord: 'folder',
  ticked: { all: "הכול מסומן", some: (k: number, n: number) => `${k} of ${n} ticked`, none: "שום דבר לא מסומן" },
  /** The torrent page says what is wanted, not what is ticked: a box there only means "selected" in selection mode. */
  wanted: { all: "כולם להורדה", some: (k: number, n: number) => `${k} מתוך ${n} להורדה`, none: "דילוג על הכול" },
  selection: { all: "נבחר", some: (k: number, n: number) => `${k} of ${n} selected`, none: "לא נבחר" },
  missing: (n: number) => `${n} חסרים`,
  selectAllIn: (name: string) => `בחר את כל הקבצים בתוך ${name}`,
  deselectAllIn: (name: string) => `בטל את הבחירה בכל הקבצים בתוך ${name}`,
  tickFolder: (name: string) => `הורד את כל הקבצים בתוך ${name}`,
  selectFolder: (name: string) => `בחר את כל הקבצים בתוך ${name}`,
  search: "חפש קבצים",
  closeSearch: "סגור חיפוש",
  sort: "מיין קבצים",
  sortTitle: "מיין לפי",
  ascending: "סדר עולה",
  descending: "סדר יורד",
  sortKeys: { name: 'Name', size: "גודל", type: 'Type' },
  show: "הצג",
  all: "הכול",
  kinds: { video: "סרטונים", audio: "שמע", subtitles: "כתוביות", image: "תמונות", other: "אחר" },
  /** What a folder row counts while one Show kind is on: "9 of 10 videos". */
  kindNouns: { video: "סרטונים", audio: "קובצי אודיו", subtitles: "קובצי כתוביות", image: "תמונות", other: "קבצים אחרים" },
  matches: (n: number) => `${n} ${n === 1 ? "התאמה" : "התאמות"}`,
  only: (kind: string) => `${kind} בלבד`,
  clear: "נקה",
  clearLabel: "נקה את החיפוש והסינון",
  selectedOf: (a: string, b: string) => `${a} of ${b} selected`,
  doneOf: (a: string, b: string) => `${a} of ${b} הושלמו`,
  doneLine: (files: number, skipped: number) => (skipped > 0 ? `${files} קבצים · ${skipped} דולגו` : `${files} files`),
  doneFilesOf: (k: number, n: number, skipped: number) => `${k} of ${n} קבצים${skipped > 0 ? ` · ${skipped} דולגו` : ''}`,
  done: 'Done',
} as const;

/**
 * "Test this download's connection" on a file the browser found. Pull request builds only: it shows whether a site that
 * refuses Maglev's downloader serves Android's own network stacks.
 */
export const connectionTest = {
  title: "Test this download's connection",
  action: (name: string) => `Test this download's connection: ${name}`,
  running: 'Sending the same request four ways. This can take a minute.',
  host: (host: string) => `Host: ${host}`,
  phone: (api: number, proxy: boolean) => `Android API ${api} · ${proxy ? 'proxy on' : 'no proxy'}`,
  sent: (s: { cookie: boolean; referer: boolean; origin: boolean; userAgent: boolean }) =>
    `Sent: cookie ${s.cookie ? 'yes' : 'no'}, referer ${s.referer ? 'yes' : 'no'}, origin ${s.origin ? 'yes' : 'no'}, user agent ${s.userAgent ? 'yes' : 'no'}`,
  clients: {
    maglev_h1: "Maglev's downloader, HTTP/1.1",
    maglev_h2: "Maglev's downloader, HTTP/2",
    okhttp: 'OkHttp, HTTP/1.1',
    platform: "Android's HttpEngine",
  },
  blockPage: 'Cloudflare block page',
  refused: 'refused',
  redirect: (host: string) => `redirects to ${host}`,
  unsent: (names: string) => `not sent: ${names}`,
  skipped: (why: string) => `Skipped: ${why}`,
  noAnswer: (why: string) => (why ? `No answer: ${why}` : 'No answer'),
  failed: (why: string) => `The test didn't run: ${why}`,
  unavailable: "This build can't run the test",
  copy: 'Copy',
  copied: 'Copied the results',
  copyFailed: "Couldn't copy the results",
  again: 'Test again',
  back: 'Back to files',
  reportTitle: 'Maglev connection test',
} as const;
/** Display adapters for transfer telemetry. The canonical ETA string is still parsed by utils/rates.ts. */
export const transferStatusCopy = {
  paused: 'מושהה',
  downloading: 'מוריד',
  checking: 'בודק',
  finishing: 'מסיים',
  etaLeft: (label: string) => {
    const hebrew = /^(?:<1 min|over a day|\d+ (?:min|h(?: \d+ min)?))$/.test(label)
      ? label.replace('over a day', 'יותר מיום').replace('<1 min', 'פחות מדקה').replace(/\bmin\b/g, 'דק׳').replace(/\bh\b/g, 'שע׳')
      : label;
    return `נותרו ${hebrew}`;
  },
} as const;
