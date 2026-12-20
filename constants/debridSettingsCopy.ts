/**
 * Words for Settings → Debrid services and its account sheet.
 * Service names come from the one table in utils/debridCopy.ts; the "code" a service shows is a PIN on AllDebrid.
 */
export const debridSettingsCopy = {
  rowTitle: "שירותי Debrid",
  pageTitle: "שירותי Debrid",
  hubOff: "כבוי",
  hubSignIn: "היכנס שוב",
  intro:
    "שירות debrid מוריד torrents בשרתים שלו, ואז שולח לך את הקבצים בקישור ישיר ומהיר. זה שירות בתשלום שאתה נרשם אליו בעצמך. Maglev עובד אותו דבר גם בלעדיו.",
  servicesHeader: "שירותים",
  notConnected: "לא מחובר",
  signedOut: "מנותק · היכנס שוב",
  connectedAs: (name: string | null, plan: string | null) => ["מחובר", name ? `as ${name}` : null].filter(Boolean).join(' ') + (plan ? ` · ${plan}` : ''),
  planFree: "תוכנית חינמית",
  planTrial: "ניסיון",
  planPremium: 'Premium',
  premiumUntil: (date: string) => `Premium עד ${date}`,
  addingHeader: "הוספת torrents",
  useDebridTitle: "השתמש ב-debrid",
  useDebridSubtitle: "הצג \"ישיר\" או \"Debrid\" כשאתה מוסיף torrent.",
  defaultTitle: "ברירת מחדל ל-torrents חדשים",
  defaultCaption: "\"הוסף torrent\" מתחיל עם הבחירה הזו. אפשר לשנות בכל פעם.",
  defaultPrivacy: "עם Debrid, קישור magnet לא נבדק דרך peers.",
  /** The two segments of the one-line choice (Add torrent and this page) and the words under it. */
  directLabel: "ישיר",
  debridLabel: (service: string) => `Debrid · ${service}`,
  directCaption: "ממי ששיתף אותו",
  debridCaption: (service: string) => `מובא על ידי ${service}, ואז נשמר בטלפון שלך`,
  /** The fallback button and the "If the service doesn't have it" option. */
  downloadDirectly: "הורד ישירות",
  notCachedTitle: "אם לשירות אין את זה",
  notCachedCaption: "הבאה משתמשת באחת מההורדות הפעילות של החשבון שלך.",
  notCachedAsk: "שאל",
  notCachedFetch: "הבא שם",
  notCachedMaglev: "הורד ישירות",
  removeDoneTitle: "הסר מהשירות אחרי ההורדה",
  removeDoneSubtitle: "מפנה מקום בחשבון שלך כשהקבצים כבר בטלפון.",
  seesNote: "השירות רואה כל torrent ששלחת לו ואת כתובת ה-IP שלך. peers רואים את השירות, לא אותך.",
  bannerTitle: (service: string) => `${service} ניתק אותך`,
  bannerBody: "היכנס שוב כדי להמשיך את ההעברות שלך.",
  bannerAction: "היכנס שוב",
  /** Under the Services card. Every service is Experimental. */
  experimentalNote: "כל שירות debrid כאן הוא ניסיוני. כל אחד דורש תוכנית בתשלום באותו שירות, ועלול לא לעבוד בכל חשבון.",
  /** Under a TorBox row on its Free plan. The account stays connected. */
  torboxFreeNote: "חשבונות TorBox Free לא יכולים לשמש מאפליקציות. האתר של TorBox עדיין עובד. תוכנית TorBox בתשלום מאפשרת ל-Maglev להשתמש בו.",
} as const;

/** One account sheet. `code` is "code" for TorBox and Real-Debrid, "PIN" for AllDebrid; Offcloud has only a pasted key. */
const displayCodeWord = (word: string): string => word === 'PIN' ? 'PIN' : 'קוד';

export const debridSheetCopy = {
  connectTitle: (service: string) => `חבר את ${service}`,
  connectBody: (service: string) => `היכנס באתר של ${service}, או הדבק את מפתח ה-API שלך.`,
  /** For a service with no sign-in on its website (Offcloud). */
  connectBodyKeyOnly: (service: string) => `הדבק את מפתח ה-API שלך ב-${service} API key.`,
  experimental: (service: string) =>
    `ניסיוני: דורש תוכנית ${service} בתשלום ועלול לא לעבוד בכל חשבון. ספר לנו איך זה הולך ב-GitHub.`,
  signInButton: (service: string) => `היכנס עם ${service}`,
  pasteKeyButton: "הדבק מפתח API",
  signedOutBody: (service: string) => `${service} ניתק אותך. היכנס שוב כדי להמשיך את ההעברות שלך.`,
  openBody: (service: string, word: string) => `פתח את ${service} והזן את ה-${displayCodeWord(word)}.`,
  codeWord: { torbox: 'code', alldebrid: 'PIN', realdebrid: 'code', offcloud: 'code' },
  openButton: (service: string) => `פתח את ${service}`,
  copyButton: (word: string) => `העתק ${displayCodeWord(word)}`,
  copied: (word: string) => word === 'PIN' ? 'ה-PIN הועתק.' : 'הקוד הועתק.',
  copyFailed: "לא ניתן היה להעתיק. בחר את הטקסט והעתק אותו.",
  openFailed: (service: string) => `לא ניתן היה לפתוח את ${service}. העתק את הקוד ופתח אותו בעצמך.`,
  footer: (minutes: number) => `הקוד תקף ל-${minutes} דקות.`,
  footerPin: "קוד ה-PIN תקף ל-10 דקות.",
  expired: (word: string) => `תוקף ה-${displayCodeWord(word)} פג.`,
  newCode: (word: string) => `קבל ${displayCodeWord(word)} חדש`,
  denied: (service: string) => `הכניסה לחשבון בוטלה ב- ${service}.`,
  tryAgain: "נסה שוב",
  noNetwork: (service: string) => `לא ניתן היה להגיע ל-${service}. בדוק את החיבור.`,
  waiting: "ממתין שתאשר…",
  keyLabel: "מפתח API",
  keyHelp: {
    torbox: "מצא אותו ב-TorBox תחת Settings, API key.",
    alldebrid: "מצא אותו ב-alldebrid.com/apikeys.",
    realdebrid: "מצא את טוקן ה-API הפרטי שלך ב-real-debrid.com/apitoken.",
    offcloud: "מצא אותו ב-Offcloud תחת Account, API key.",
  },
  connect: "חבר",
  keyRefused: (service: string) => `${service} לא קיבל את המפתח הזה.`,
  back: "חזרה",
  connected: (service: string) => `מחובר ל-${service}.`,
  linesName: (name: string) => `מחובר בתור ${name}`,
  linesPlan: (plan: string) => `תוכנית: ${plan}`,
  disconnect: "נתק",
  disconnectTitle: (service: string) => `לנתק את ${service}?`,
  disconnectBody: (service: string) => `Maglev שוכח את המפתח שלך. Torrents שכבר ב-${service} נשארים בחשבון ה-${service} שלך.`,
  disconnectJobs: (n: number, service: string) =>
    `${n === 1 ? 'העברה אחת שמשתמשת' : `${n} העברות שמשתמשות`} ${service} will stop. Their unfinished files stay in your downloads and nothing is deleted.`,
  cancel: "ביטול",
  disconnected: (service: string) => `נותק מ-${service}.`,
  stopped: (n: number, service: string) => `Stopped ${n === 1 ? 'העברה אחת נעצרה' : `${n} העברות נעצרו`} ב-${service}.`,
  disconnectFailed: "לא ניתן היה לנתק. נסה שוב.",
} as const;
