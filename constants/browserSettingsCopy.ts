/**
 * Copy for Settings › Browser: the hub, its section screens and the site lists.
 * Kept apart from copy.ts so the browser settings land in one place. Titles are the visible labels the settings
 * search index matches (utils/settingsIndex.ts).
 */
import type { BrowserPrefs, PopupPolicy } from '../utils/prefs/browser';
import type { CustomEngine, SearchEngine } from '../utils/browserUrl';

export type HubSection = 'general' | 'startPage' | 'privacy' | 'blocking' | 'more';

export const searchEngineNames: Record<SearchEngine, string> = {
  duckduckgo: 'DuckDuckGo',
  google: 'Google',
  bing: 'Bing',
  brave: 'Brave',
};

/** The name shown for the selected engine: a preset's, or the saved name of a custom one. */
export function engineName(id: string, customs: readonly CustomEngine[]): string {
  // No runtime import of utils/browserUrl here: the settings checks load this file on its own.
  const custom = customs.find((c) => `custom:${c.id}` === id);
  if (custom) return custom.name;
  return searchEngineNames[id as SearchEngine] ?? searchEngineNames.duckduckgo;
}

const popupShort: Record<PopupPolicy, string> = { ask: "שאל", block: "חסום", allow: "התר" };

export const browserSettingsCopy = {
  hubTitle: "דפדפן",
  sections: {
    general: "כללי",
    startPage: "דף פתיחה",
    privacy: "פרטיות ונתוני אתרים",
    blocking: "פרסומות וחלונות קופצים",
    blocklists: "רשימות סינון",
    extras: "קבצים שנמצאו ואבטחה",
  },
  /** Hub group headers, then the section headers on each screen. */
  groups: { browsing: "גלישה", privacySafety: "פרטיות ובטיחות", pages: "הדפים שלך", more: "עוד" },
  headers: {
    searchEngine: "מנוע חיפוש",
    textSize: "גודל טקסט",
    pages: "דפים",
    ads: "פרסומות",
    popups: "חלונות קופצים והפניות",
    history: "היסטוריה",
    cookies: "עוגיות ונתוני אתרים",
    blankTab: "בלשונית ריקה",
    foundFiles: "קבצים שנמצאו",
    security: "אבטחה",
    blockList: "רשימת חסימה",
    listAddresses: "כתובות רשימות",
    otherApps: "קישורים מאפליקציות אחרות",
  },
  /** One line under each pop-up choice. */
  popupLines: {
    ask: "כרטיס שואל לפני שחלון קופץ נפתח.",
    block: "חלונות קופצים אף פעם לא נפתחים. הגדרות אתר ו\"חלונות קופצים שנחסמו\" סופרים אותם.",
    allow: "חלונות קופצים נפתחים בלשונית חדשה.",
  },
  textPreview: "דג סקרן שט בים מאוכזב ולפתע מצא חברה.",
  privacy: {
    blockCookies: "חסום עוגיות מאתרים אחרים",
    blockCookiesSubtitle: "מונע מאתרים אחרים לעקוב אחריך בין דפים.",
    gpc: "בקש מאתרים לא למכור או לשתף את הנתונים שלי",
    gpcSubtitle: "מודיע לכל אתר שאתה מבקר בו, דרך Global Privacy Control. אתרים שקוראים את זה בשרת שלהם רואים את זה רק כשאתה פותח כתובת בעצמך.",
  },
  advanced: {
    httpsFirst: "נסה קודם https",
    httpsFirstSubtitle: "פותח את הגרסה המאובטחת של אתר כשיש כזו.",
  },
  general: {
    desktopSite: "אתר שולחני כברירת מחדל",
    desktopSiteSubtitle: "מבקש מאתרים את הגרסה השולחנית שלהם כברירת מחדל.",
    engineCaption: "משמש כשאתה מקליד מילים במקום כתובת.",
    openLinks: "פתח קישורים מאפליקציות אחרות",
    openLinksSubtitle: "מציג את Maglev כשאתה מקיש \"פתח באמצעות\" על קישור.",
    openLinksCaption: "דפים נפתחים בדפדפן של Maglev. קישורי קבצים וסרטונים פותחים כרטיס שבו אפשר להוריד אותם.",
    openLinksDefaultNote: "Maglev הוא דפדפן ברירת המחדל שלך. אם תכבה את זה, Android ישתמש בדפדפן אחר או ישאל באיזה להשתמש.",
    openLinksOffNotice: "Maglev כבר לא דפדפן ברירת המחדל שלך.",
    openLinksFailed: "לא ניתן היה לשנות את זה. נסה שוב.",
    addEngine: "הוסף מנוע חיפוש",
    addEngineSubtitle: "השתמש באתר כמו SearXNG או Kagi.",
    editEngine: "ערוך מנוע חיפוש",
    nameField: "שם",
    namePlaceholder: 'SearXNG',
    addressField: "כתובת חיפוש",
    addressHelper: "השתמש ב-%s במקום שבו מילות החיפוש נכנסות, כמו https://example.com/search?q=%s",
    save: "שמור",
    full: (max: number) => `אפשר להוסיף עד ${max} מנועי חיפוש. הסר אחד כדי להוסיף אחר.`,
    editLabel: (name: string) => `ערוך את ${name}`,
    deleteLabel: (name: string) => `מחק את ${name}`,
    deleted: (name: string) => `Removed ${name}.`,
    deletedFallback: (name: string) => `Removed ${name} הוסר. מחפש עכשיו עם DuckDuckGo.`,
    undo: "בטל",
  },
  startPage: {
    showFrequent: "הצג אתרים שמבקרים בהם הרבה",
    showFrequentSubtitle: "האתרים שאתה פותח הכי הרבה, מההיסטוריה שלך.",
    showBookmarks: "הצג סימניות",
    showBookmarksSubtitle: "הדפים ששמרת, מוצגים כאריחים.",
    caption: "דפים אחרונים עדיין מוצגים מתחת לדף הפתיחה כשההיסטוריה נשמרת.",
    allHidden: { title: "דף הפתיחה ריק", body: "הפעל מחדש מדור ב\"דף פתיחה\" בהגדרות הדפדפן." },
  },
  blocking: {
    adBlock: "חסימת פרסומות",
    adBlockSubtitle: "חוסם פרסומות ומעקבים בדפים שאתה פותח.",
    blocklists: "רשימות סינון",
    blocklistsSubtitle: "רשימות הפרסומות והמעקבים ש-Maglev חוסם.",
    /** "7 lists on, updated 3 h ago". */
    listsSummary: (n: number, when: string | null) => `${n} ${n === 1 ? 'רשימה פועלת' : 'רשימות פועלות'} on${when ? `, עודכנו ${when}` : ''}`,
    offSummary: "כבוי כש\"חסימת פרסומות\" כבויה",
    adSites: "אתרים מורשים",
    adSitesCaption: "אתרים שבהם \"חסימה באתר הזה\" כבויה. כבה אותה מתפריט ⋮ של הדף, ב\"הגדרות אתר\". הסר אתר כדי לחסום בו שוב.",
    sitesCount: (n: number) => (n === 0 ? "אין" : n === 1 ? "אתר אחד" : `${n} אתרים`),
    hint: "כבה חסימה לאתר אחד מתפריט ⋮ של הדף.",
    offHint: "דפים נטענים עם פרסומות ומעקבים. הרשימות עדיין מתעדכנות, ולכן הן מוכנות כשתפעיל שוב.",
    siteRules: "אתרים עם הגדרה משלהם",
  },
  siteRules: {
    add: "הוסף אתר",
    addHint: "הזן כתובת אתר כדי לקבוע את אפשרויות החלונות הקופצים וההפניות שלו.",
    invalidSite: "הזן כתובת אתר.",
    empty: { title: "לא נוספו אתרים", body: "אתרים עם הגדרות משלהם לחלונות קופצים או הפניות מופיעים כאן." },
    popups: "חלונות קופצים",
    useDefault: "השתמש בברירת המחדל של הדפדפן",
    useDefaultHint: "משתמש בבחירת החלונות הקופצים בהגדרות הדפדפן.",
    popupAllowed: "חלונות קופצים מותרים",
    popupBlocked: "חלונות קופצים חסומים",
    redirectsBlocked: "הפניות חסומות",
    reset: "אפס הגדרות אתר",
    allowRedirect: "התר תמיד",
    redirectScope: (from: string, to: string) => `מ-${from} אל ${to}`,
    destinations: "יעדי הפניה מורשים",
    addDestination: "הוסף יעד",
    addDestinationHint: (host: string) => `התר הפניות מ-${host} לכתובת הזו, כולל דפים ששולחים אותך לשם בעצמם. שמות באלפבתים אחרים מומרים עבורך.`,
    addSubmit: "הוסף",
    remove: "הסר",
    destinationPlaceholder: 'example.com',
    from: (host: string) => `מ-${host}`,
    removeDestination: (from: string, to: string) => `הסר הפניה מ-${from} אל ${to}`,
    sameDestination: "הזן כתובת באתר אחר.",
    duplicateDestination: "ההפניה הזו כבר מותרת.",
  },
  blocklists: {
    unavailable: "רשימות סינון לא זמינות בגרסה הזו.",
  },
  media: {
    hideSmall: "הסתר קבצים קטנים ב\"מצא סרטונים\"",
    hideSmallSubtitle: "מסתיר וידאו ושמע מתחת ל-1 MB ותמונות מתחת ל-50 KB ברשימת הקבצים שנמצאו.",
  },
  sites: {
    search: "חפש אתרים",
    noMatch: "אין אתרים תואמים",
    noMatchBody: "נסה חלק אחר של הכתובת.",
    popupEmpty: { title: "אין אתרים מורשים", body: "אתרים שאתה מתיר להם לפתוח חלונות קופצים מופיעים כאן." },
    blockInstead: "חסום במקום",
  },
  popupCard: {
    block: "חסום",
    allowOnce: "התר פעם אחת",
    alwaysAllowShort: "התר תמיד",
    alwaysAllow: (host: string) => `התר תמיד ב-${host}`,
    /** The 5 s notice after Block. */
    blockedOn: (host: string) => `חלונות קופצים נחסמו ב-${host}`,
    undo: "בטל",
  },
  /** The site's pop-up choice in the ⋮ page menu. */
  popupSite: {
    ask: "שאל",
    allow: "התר",
    block: "חסום",
    hint: { ask: "שואל בכל פעם", allow: "מותר כאן תמיד", block: "חסום כאן תמיד" },
  },
  blockedPopups: {
    title: "חלונות קופצים שנחסמו",
    row: "חלונות קופצים שנחסמו",
    none: "אין",
    empty: { title: "שום דבר לא נחסם עדיין", body: "חלונות קופצים שאתה חוסם מופיעים כאן, עם האתרים שמהם הגיעו." },
    countLine: (n: number, last: string) => (last ? `${n} נחסמו · אחרון ${last}` : `${n} נחסמו`),
    alwaysBlocked: "חסום תמיד",
    /** What a blocked link was: a new window, a redirect, or another app. */
    kinds: { window: "חלון קופץ", redirect: "הפניה", app: "פותח אפליקציה אחרת" } as Record<string, string>,
    siteTitle: "קישורים שנחסמו",
    siteEmpty: { title: "אין קישורים שנחסמו", body: "לאתר הזה אין חלונות קופצים חסומים שמורים." },
    copyHint: "הקש או לחץ והחזק קישור כדי להעתיק אותו.",
    copied: "הקישור הועתק.",
    unblock: "בטל חסימה",
    unblockBody: "האתר הזה כבר לא חסום תמיד. החלונות הקופצים שלו ישאלו אותך שוב.",
    allowInstead: "התר במקום",
    allowInsteadBody: "חלונות קופצים מהאתר הזה יורשו להיפתח.",
    clearLog: "נקה יומן",
    clearLogBody: "מסיר את הקישורים החסומים ששמורים לאתר הזה. החסימה עצמה נשארת.",
  },
} as const;

/** The live one-line summaries the hub shows under each section. */
export function hubSummaries(p: BrowserPrefs): Record<HubSection, string> {
  const start = [p.showFrequentSites && 'Often visited sites', p.showBookmarksOnStart && "סימניות"].filter(Boolean);
  return {
    general: `${engineName(p.searchEngine, p.customEngines)} · טקסט ${p.browserTextZoom}% · ${p.darkPages ? 'דפים כהים פועלים' : 'דפים כהים כבויים'}`,
    startPage: start.length ? start.join(' · ') : "שום דבר לא מוצג",
    privacy: `${p.privateBrowsing ? 'גלישה פרטית פועלת' : 'גלישה פרטית כבויה'} · ${p.saveHistory ? 'ההיסטוריה נשמרת' : 'ההיסטוריה לא נשמרת'}`,
    blocking: `${p.adBlock ? 'פרסומות נחסמות' : 'פרסומות מותרות'} · חלונות קופצים: ${popupShort[p.popupPolicy]}`,
    more: `${p.hideSmallFiles ? 'הסתר קבצים קטנים' : 'הצג קבצים קטנים'} · ${p.httpsFirst ? 'HTTPS קודם' : 'HTTPS קודם כבוי'}`,
  };
}
