/**
 * What a stopped debrid job says and offers, per error code.
 * Pure: no React. Rust picks the code; these are the words. A code the app doesn't know reads as `DEBRID_UNKNOWN`.
 * Every code has a way out, and every stopped job can fall back to Download directly.
 */
import type { DebridCode, DebridService } from 'maglev-engine';

export type DebridErrorAction =
  | 'signInAgain'
  | 'tryAgain'
  | 'downloadWithMaglev'
  | 'remove'
  | 'disconnect'
  | 'sendAgain';

export interface DebridErrorCopy {
  title: string;
  body: string;
  /** In the order they are shown. */
  actions: DebridErrorAction[];
}

export const DEBRID_NAMES: Record<DebridService, string> = {
  torbox: 'TorBox',
  alldebrid: 'AllDebrid',
  realdebrid: 'Real-Debrid',
  offcloud: 'Offcloud',
};

/**
 * Every service is marked Experimental: each needs a paid plan with that service, and none has been proven across
 * account types. TorBox's Free plan is refused every app call, which only a real account showed.
 */
export const DEBRID_EXPERIMENTAL: ReadonlySet<DebridService> = new Set<DebridService>(['torbox', 'alldebrid', 'realdebrid', 'offcloud']);

export const isExperimentalService = (service: DebridService): boolean => DEBRID_EXPERIMENTAL.has(service);

const CODES: ReadonlySet<string> = new Set<DebridCode>([
  'DEBRID_SIGN_IN', 'DEBRID_CONFIRM', 'DEBRID_ACCOUNT_CLOSED', 'DEBRID_PLAN', 'DEBRID_PLAN_NO_APPS', 'DEBRID_TOO_LARGE', 'DEBRID_LIMIT', 'DEBRID_QUOTA', 'DEBRID_UNAVAILABLE',
  'DEBRID_FAILED', 'DEBRID_REFUSED', 'DEBRID_NETWORK_REFUSED', 'DEBRID_GONE', 'DEBRID_OTHER_ACCOUNT', 'DEBRID_UNKNOWN',
]);

export function isDebridCode(code: string): code is DebridCode {
  return CODES.has(code);
}

/**
 * `vpnOnly`: the user's VPN only setting is on, which changes what a refused network should try. `freePlan`: the
 * service's account is on its Free plan, which is when the size cap is worth naming.
 */
export function debridErrorCopy(code: string, service: DebridService, opts: { vpnOnly?: boolean; freePlan?: boolean } = {}): DebridErrorCopy {
  const n = DEBRID_NAMES[service];
  const c: DebridCode = isDebridCode(code) ? code : 'DEBRID_UNKNOWN';
  switch (c) {
    case 'DEBRID_SIGN_IN':
      return { title: `${n} signed you out`, body: "היכנס שוב כדי להמשיך.", actions: ['signInAgain', 'downloadWithMaglev'] };
    case 'DEBRID_CONFIRM':
      return {
        title: `${n} wants to confirm this sign-in`,
        body: `פתח את האימייל ש-${n} שלח לך, ואז נסה שוב.`,
        actions: ['tryAgain', 'downloadWithMaglev'],
      };
    case 'DEBRID_ACCOUNT_CLOSED':
      return { title: `${n} has closed this account`, body: "נתק אותו, או הורד ישירות במקום.", actions: ['disconnect', 'downloadWithMaglev'] };
    case 'DEBRID_PLAN':
      return { title: `Your ${n} plan doesn't allow this`, body: "הורד ישירות במקום.", actions: ['downloadWithMaglev', 'remove'] };
    case 'DEBRID_PLAN_NO_APPS':
      return {
        title: `Your ${n} plan can't be used from apps`,
        body: `הורד ישירות, או עבור לתוכנית בתשלום ב-${n} plan.`,
        actions: ['downloadWithMaglev', 'remove'],
      };
    case 'DEBRID_TOO_LARGE':
      return {
        title: `Too big for your ${n} plan`,
        body: opts.freePlan
          ? `${n} מקבלים torrents עד 10 GB. הורד ישירות, או השתמש בתוכנית בתשלום ב-${n} plan.`
          : `ה-torrent הזה חורג ממגבלת הגודל של התוכנית שלך ב-${n}. הורד ישירות במקום.`,
        actions: ['downloadWithMaglev', 'remove'],
      };
    case 'DEBRID_LIMIT':
      return {
        title: `Your ${n} account is full`,
        body: "כל ההורדות הפעילות בו בשימוש. נסה שוב כשאחת מסתיימת.",
        actions: ['tryAgain', 'downloadWithMaglev'],
      };
    case 'DEBRID_QUOTA':
      return { title: `You've used today's ${n} download allowance`, body: "נסה שוב מאוחר יותר, או הורד ישירות.", actions: ['tryAgain', 'downloadWithMaglev'] };
    case 'DEBRID_UNAVAILABLE':
      return { title: `${n} isn't answering`, body: "Maglev ינסה שוב בעצמו.", actions: ['downloadWithMaglev'] };
    case 'DEBRID_FAILED':
      return { title: `${n} couldn't fetch this torrent`, body: "ייתכן שאף אחד לא משתף אותו.", actions: ['downloadWithMaglev', 'remove'] };
    case 'DEBRID_REFUSED':
      return { title: `${n} refused this torrent`, body: "הורד ישירות במקום.", actions: ['downloadWithMaglev', 'remove'] };
    case 'DEBRID_NETWORK_REFUSED':
      return {
        title: `${n} doesn't allow this network`,
        body: opts.vpnOnly
          ? "ההגדרה \"רק דרך VPN\" של Maglev שומרת אותך ב-VPN. הורד ישירות במקום."
          : "כבה את ה-VPN או נסה רשת אחרת.",
        actions: ['tryAgain', 'downloadWithMaglev'],
      };
    case 'DEBRID_GONE':
      return { title: `This torrent is no longer on ${n}`, body: "הוא הוסר שם.", actions: ['sendAgain', 'downloadWithMaglev', 'remove'] };
    case 'DEBRID_OTHER_ACCOUNT':
      return { title: `This was sent with another ${n} account`, body: "שלח שוב עם החשבון שבו אתה משתמש עכשיו.", actions: ['sendAgain', 'remove'] };
    case 'DEBRID_UNKNOWN':
    default:
      return { title: `${n} had a problem`, body: "משהו השתבש. נסה שוב, או הורד ישירות.", actions: ['tryAgain', 'downloadWithMaglev'] };
  }
}

// ---------------------------------------------------------------------------------------------------------------------
// Transfers row and detail screen. Words only; the phase logic is in components/transfers/model.ts.
// ---------------------------------------------------------------------------------------------------------------------

/** What a debrid row or the detail screen can offer. The label is `debridActionLabel`. */
export type DebridRowActionKind =
  | 'fetch'
  | 'maglev'
  | 'remove'
  | 'retry'
  | 'chooseFiles'
  | 'downloadAll'
  | 'pause'
  | 'resume'
  | 'signIn'
  | 'resend'
  | 'disconnect'
  | 'open'
  | 'openFolder'
  | 'share';

/** The error table's action names, as row actions. */
export const ERROR_ACTION_KIND: Record<DebridErrorAction, DebridRowActionKind> = {
  signInAgain: 'signIn',
  tryAgain: 'retry',
  downloadWithMaglev: 'maglev',
  remove: 'remove',
  disconnect: 'disconnect',
  sendAgain: 'resend',
};

export function debridActionLabel(kind: DebridRowActionKind, service: DebridService): string {
  switch (kind) {
    case 'fetch':
      return `הבא ב-${DEBRID_NAMES[service]}`;
    case 'maglev':
      return "הורד ישירות";
    case 'remove':
      return 'Remove';
    case 'retry':
      return "נסה שוב";
    case 'chooseFiles':
      return "בחר קבצים";
    case 'downloadAll':
      return "הורד הכול";
    case 'pause':
      return 'Pause';
    case 'resume':
      return 'Resume';
    case 'signIn':
      return "היכנס שוב";
    case 'resend':
      return "שלח שוב";
    case 'disconnect':
      return 'Disconnect';
    case 'open':
      return 'Open';
    case 'openFolder':
      return "פתח תיקייה";
    case 'share':
      return 'שתף';
  }
}

/** The status line of a row, one phrase per phase (the error table has the rest). */
export const debridRowCopy = {
  via: (service: DebridService) => `דרך ${DEBRID_NAMES[service]}`,
  checking: (service: DebridService) => `בודק את ${DEBRID_NAMES[service]}`,
  adding: (service: DebridService) => `שולח אל ${DEBRID_NAMES[service]}`,
  ask: (service: DebridService) => `${DEBRID_NAMES[service]} עוד אין את זה`,
  limit: (service: DebridService) => `החשבון שלך ב-${DEBRID_NAMES[service]} מלא`,
  fetching: (service: DebridService) => `${DEBRID_NAMES[service]} מביא את זה`,
  noPeers: (service: DebridService) => `${DEBRID_NAMES[service]} עדיין לא מוצא מי משתף את זה`,
  /** A torrent that was already on the account waits for its owner to pick the files there. Maglev doesn't pick for them. */
  chooseOnService: (service: DebridService) => `בחר קודם את הקבצים ב-${DEBRID_NAMES[service]}`,
  choose: (service: DebridService) => `מוכן ב-${DEBRID_NAMES[service]} · בחר קבצים`,
  ready: (service: DebridService) => `מקבל קישור מ-${DEBRID_NAMES[service]}`,
  freshLink: (service: DebridService | null) => (service ? `מקבל קישור חדש מ-${DEBRID_NAMES[service]}` : "מקבל קישור חדש"),
  signIn: (service: DebridService) => `היכנס שוב ל-${DEBRID_NAMES[service]}`,
  failed: (service: DebridService) => `${DEBRID_NAMES[service]} לא הצליח להביא את זה`,
  removing: (service: DebridService) => `מסיר מ-${DEBRID_NAMES[service]}`,
  done: "ההורדה הסתיימה",
  paused: "מושהה",
  /** The phone is offline: the transfer waits for its link to come back, nothing is wrong. */
  offline: "ממתין לחיבור",
  /** "TorBox isn't answering. Trying again in 2 min." `retryAtMs` is the next try; whole minutes, at least 1. */
  notAnswering: (service: DebridService, retryAtMs: number | null, nowMs: number) => {
    const n = DEBRID_NAMES[service];
    if (retryAtMs == null) return `${n} לא עונה`;
    const mins = Math.max(1, Math.ceil((retryAtMs - nowMs) / 60_000));
    return `${n} לא עונה. מנסה שוב בעוד ${mins} דק׳.`;
  },
};

/** The detail screen. */
export const debridDetailCopy = {
  /** Before the engine's first list after a cold start (a notification tap): the job may well be there. */
  loading: "טוען…",
  missingTitle: "ההעברה הזו נעלמה",
  missingBody: "ייתכן שהיא הוסרה.",
  back: "חזרה להעברות",
  filesHeading: "קבצים",
  noFiles: "רשימת הקבצים מופיעה כשלשירות יש את ה-torrent.",
  askBody: (service: DebridService) => `${DEBRID_NAMES[service]} יכול להביא את זה בשבילך, וזה משתמש באחת מההורדות הפעילות שלך שם. או שאפשר להוריד ישירות ממי ששיתף אותו.`,
  chooseTitle: "בחר קבצים",
  chooseHint: "בחר מה להוריד. השאר נשאר בשירות.",
  chooseStart: (count: number, bytes: string) => (count === 0 ? "בחר קובץ כדי להתחיל" : `התחל הורדה · ${bytes}`),
  copyMagnet: "העתק קישור magnet",
  magnetCopied: "קישור magnet הועתק",
  magnetFailed: "לא ניתן היה להעתיק את קישור ה-magnet",
  removeTitle: "להסיר את ההעברה הזו?",
  removeAlso: (service: DebridService) => `היא תוסר גם מ-${DEBRID_NAMES[service]}.`,
  /** The torrent was already on the service before Maglev sent it, so Remove leaves that copy alone. */
  removeStays: (service: DebridService) => `היא נשארת ב-${DEBRID_NAMES[service]}, כי היא הייתה שם לפני ששלחת אותה.`,
  removeKeep: "הסר (שמור קבצים)",
  removeDelete: "הסר ומחק קבצים",
  stillOnService: (service: DebridService) => `היא עדיין ב-${DEBRID_NAMES[service]}.`,
  openService: (service: DebridService) => `פתח את ${DEBRID_NAMES[service]}`,
  archives: (n: number, ext: string) => `נשמרו כפי שהגיעו: ${n} ${n === 1 ? 'קובץ' : 'קבצים'} מסוג ${ext}.`,
  fileSkipped: "לא מורידים",
  fileWaiting: "ממתין לקישור",
  handedToMaglev: "מוריד ישירות.",
  actionFailed: "לא ניתן היה לבצע. נסה שוב.",
  viaLine: (service: DebridService) => `דרך ${DEBRID_NAMES[service]}`,
};

/**
 * The line on the Remove sheet about the service's copy: a torrent Maglev put there comes off again (until the job is
 * over); one that was already there stays. Null when an older engine did not say, or nothing is left to say.
 */
export function debridRemoveNote(job: { service: DebridService; phase: string; addedByMaglev?: boolean }): string | null {
  if (job.addedByMaglev === true) return job.phase !== 'done' ? debridDetailCopy.removeAlso(job.service) : null;
  if (job.addedByMaglev === false) return debridDetailCopy.removeStays(job.service);
  return null;
}

/** Service sites the detail screen can open ("It's still on TorBox"). Plain pages, no account data. */
export const DEBRID_SITES: Record<DebridService, string> = {
  torbox: 'https://torbox.app',
  alldebrid: 'https://alldebrid.com',
  realdebrid: 'https://real-debrid.com',
  offcloud: 'https://offcloud.com',
};

/** What a failed call says: the error table's title for a debrid code, else the plain "couldn't do that". Never the engine's own text. */
export function debridFailText(code: string | undefined, service: DebridService): string {
  return code && isDebridCode(code) ? debridErrorCopy(code, service).title : debridDetailCopy.actionFailed;
}
