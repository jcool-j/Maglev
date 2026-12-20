/**
 * The one place that says why a transfer is held. Every `pausedBy` value, every
 * active-block tag and "queued" map to a card line, a banner title and body, the setting that fixes it,
 * and whether "Resume anyway" is allowed. Cards, detail screens and the Transfers banner read from here.
 * Pure: no React, no react-native.
 */
import type { ActiveBlock, ActiveBlockTag } from 'maglev-engine';

export interface ReasonSetting {
  label: string;
  route: string;
}

export interface Reason {
  key: string;
  /** The card line. */
  short: string;
  /** Banner and detail heading. */
  title: string;
  /** Banner and detail sentence. */
  body: string;
  /** The setting that changes this rule, or null when nothing in Settings does. */
  setting: ReasonSetting | null;
  /** Whether "Resume anyway" is allowed. False means the setting (or waiting) is the way out. */
  override: boolean;
}

/** What the table needs beyond the key: the active blocks (for numbers and the Wi-Fi cause) and the queue size. */
export interface BlockContext {
  blocks?: readonly ActiveBlock[];
  queueLimit?: number;
  /** The current time, for a schedule's "Resumes at". Defaults to now; tests pass their own. */
  nowMs?: number;
}

/** Everything a card or banner can be held for, in the order a banner shows them. */
export const BANNER_ORDER: readonly ActiveBlockTag[] = [
  'storage_full',
  'offline',
  'network_unvalidated',
  'vpn_required',
  'wifi_only',
  'charging_only',
  'battery',
  'schedule',
  'seed_metered',
];

const NETWORK: ReasonSetting = { label: "רשת", route: '/settings/network' };
const POWER: ReasonSetting = { label: "חשמל", route: '/settings/power' };

function clock(epochMs: number): string {
  const d = new Date(epochMs);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function fixed(key: string, short: string, title: string, body: string, setting: ReasonSetting | null, override: boolean): Reason {
  return { key, short, title, body, setting, override };
}

/** The reason for a `pausedBy` value, an active-block tag or "queued". Null for anything else (a null `pausedBy`, an unknown tag). */
export function reasonFor(key: string | null | undefined, ctx: BlockContext = {}): Reason | null {
  if (!key) return null;
  const block = ctx.blocks?.find((b) => b.tag === key);
  switch (key) {
    case 'wifi_only': {
      if (block?.cause === 'ssid') {
        return fixed(key, "ממתין ל-Wi-Fi מותר", "ממתין ל-Wi-Fi מותר", "ה-Wi-Fi הזה לא ברשימת הרשתות המותרות שלך.", { label: "רשתות Wi-Fi מותרות", route: '/settings/network' }, false);
      }
      // Metered is not always mobile data (hotspot, metered Wi-Fi). The short form stays short.
      return fixed(key, "ממתין ל-Wi-Fi", "ממתין ל-Wi-Fi", "\"Wi-Fi בלבד\" פועל, והחיבור הזה מוגבל בנפח.", { label: "Wi-Fi בלבד", route: '/settings/network' }, true);
    }
    case 'battery': {
      const th = block?.thresholdPct;
      const lv = block?.levelPct;
      const title = th != null ? `הסוללה מתחת ל-${th}%` : "הסוללה חלשה";
      const body =
        th != null
          ? `העברות מושהות כשהסוללה מתחת ל-${th}% ואינה בטעינה.${lv != null ? ` היא ב-${lv}%.` : ''}`
          : "העברות מושהות כשהסוללה חלשה ואינה בטעינה.";
      return fixed(key, title, title, body, { label: "ניתוק בסוללה חלשה", route: '/settings/power' }, true);
    }
    case 'charging_only':
      return fixed(key, "ממתין למטען", "ממתין למטען", "\"בטעינה בלבד\" פועל.", { label: "בטעינה בלבד", route: '/settings/power' }, true);
    case 'network_unvalidated':
      // Also fires when the router has no internet; a sign-in page is only a possibility.
      return fixed(key, "ממתין לאינטרנט", "ממתין לאינטרנט", "הרשת הזו לא מגיעה לאינטרנט. אם יש לה דף התחברות, פתח אותו.", null, false);
    case 'vpn_required':
      return fixed(key, "ממתין ל-VPN", "ממתין ל-VPN", "\"רק דרך VPN\" פועל, ואין VPN מחובר.", { label: "רק דרך VPN", route: '/settings/network' }, false);
    case 'offline':
      return fixed(key, "אין חיבור לאינטרנט", "אין חיבור לאינטרנט", "Transfers go on when the connection is back.", null, false);
    case 'schedule': {
      // A time that has already passed is stale: say the generic line instead of a past clock time.
      const at = block?.resumesAtMs != null && block.resumesAtMs > (ctx.nowMs ?? Date.now()) ? block.resumesAtMs : null;
      const body = at != null ? `ממשיך ב-${clock(at)}.` : "לוח הזמנים שלך לא מאפשר העברות עכשיו.";
      return fixed(key, "מושהה לפי לוח הזמנים שלך", "מושהה לפי לוח הזמנים שלך", body, { label: "לוח זמנים", route: '/settings/scheduling' }, true);
    }
    case 'storage_full':
      return fixed(key, "האחסון מלא", "האחסון כמעט מלא", "Maglev משאיר קצת מקום פנוי בטלפון שלך. פנה מקום כדי להמשיך.", { label: "אחסון", route: '/settings/storage' }, false);
    case 'seed_metered':
      return fixed(key, "השיתוף ממתין ל-Wi-Fi", "השיתוף ממתין ל-Wi-Fi", "שיתוף בנתונים סלולריים כבוי.", { label: "שיתוף בנתונים סלולריים", route: '/settings/network' }, false);
    case 'fgs_timeout':
      return fixed(key, "נעצר ברקע", "נעצר ברקע", "Android עצר את Maglev אחרי ריצה ארוכה ברקע. הקש \"המשך\".", null, false);
    case 'queued': {
      const n = ctx.queueLimit;
      const has = n != null && n > 0;
      return fixed(
        key,
        has ? `בתור · ${n} בו-זמנית` : 'Queued',
        'Queued',
        has ? `${n} הורדות רצות בו-זמנית. ההורדה הזו מתחילה כשאחת מסתיימת.` : "רק חלק מההורדות רצות בו-זמנית. ההורדה הזו מתחילה כשאחת מסתיימת.",
        { label: "הורדות פעילות", route: '/settings/speed' },
        false,
      );
    }
    // Not held by a rule: the user's own pause, the seeding limit, and the health tags.
    case 'user':
      return fixed(key, 'Paused', 'Paused', "אתה השהית את זה.", null, false);
    case 'seed_limit':
      return fixed(key, 'Done', 'Done', 'It finished sharing, as you set it to.', null, false);
    // The same stop on a torrent that has files to download again (ticked after it finished): not done, and Resume
    // starts it.
    case 'seed_limit_more':
      return fixed(key, 'Paused', 'Paused', 'You added files after it finished. Downloads the new files when there is room.', null, false);
    case 'files_missing':
      return fixed(key, "דרושה בחירה שלך", "דרושה בחירה שלך", "חלק מהקבצים נמחקו מחוץ ל-Maglev.", null, false);
    case 'files_foreign':
      return fixed(key, "דרושה בחירה שלך", "דרושה בחירה שלך", "בתיקייה הזו יש קבצים מהתקנה קודמת של Maglev, ו-Android לא מאפשר להתקנה הזו לשנות אותם.", null, false);
    case 'files_mismatch':
      return fixed(key, "דרושה בחירה שלך", "דרושה בחירה שלך", "חלק מהקבצים שכבר היו כאן לא תואמים להורדה הזו.", null, false);
    case 'files_changed':
      return fixed(key, "הקבצים השתנו", "הקבצים השתנו", "הקבצים בטלפון שלך השתנו מאז הבדיקה האחרונה של Maglev.", null, false);
    case 'storage_unavailable':
      return fixed(key, "כרטיס ה-SD הוסר", "האחסון לא זמין", "התיקייה לא זמינה. כרטיס ה-SD מוכנס?", { label: "אחסון", route: '/settings/storage' }, false);
    case 'no_peers':
      return fixed(key, "אף אחד לא משתף", "אף אחד לא משתף", "אף אחד לא שיתף את זה כבר זמן מה.", { label: "הפסק להמתין ל-peers", route: '/settings/speed' }, false);
    default:
      return null;
  }
}

/** A block's own reason (numbers and cause come from the block itself). */
export function reasonForBlock(block: ActiveBlock, queueLimit?: number, nowMs?: number): Reason {
  return reasonFor(block.tag, { blocks: [block], queueLimit, nowMs }) as Reason;
}

function rank(tag: string): number {
  const i = (BANNER_ORDER as readonly string[]).indexOf(tag);
  return i < 0 ? BANNER_ORDER.length : i;
}

/** Blocks sorted by banner order. */
function sortBlocks(blocks: readonly ActiveBlock[]): ActiveBlock[] {
  return [...blocks].sort((a, b) => rank(a.tag) - rank(b.tag));
}

/**
 * The blocks the Transfers banner shows. Rules hold unfinished transfers; `seed_metered` holds only a
 * finished torrent that could be seeding.
 */
export function visibleBlocks(blocks: readonly ActiveBlock[], ctx: { hasUnfinished: boolean; hasSeedEligible: boolean }): ActiveBlock[] {
  return sortBlocks(blocks).filter((b) => (b.tag === 'seed_metered' ? ctx.hasSeedEligible : ctx.hasUnfinished));
}

/**
 * The holds as the message bar lists them: with no network at all ("offline") a Wi-Fi only hold says nothing more, so
 * the two are one item, "No internet connection", and never two lines joined. With a network, Wi-Fi only stays.
 */
export function mergeNetworkBlocks(blocks: readonly ActiveBlock[]): readonly ActiveBlock[] {
  return blocks.some((b) => b.tag === 'offline') ? blocks.filter((b) => b.tag !== 'wifi_only') : blocks;
}

/**
 * The number on "+N more": entries after the first. A seed-only hold (`seed_metered`) holds no download,
 * so it is left out of the count while a download-holding entry is shown. It still appears in the sheet.
 */
export function moreCount(keys: readonly string[]): number {
  if (keys.length <= 1) return 0;
  const rest = keys.slice(1);
  const holdsDownload = keys.some((k) => k !== 'seed_metered');
  return holdsDownload ? rest.filter((k) => k !== 'seed_metered').length : rest.length;
}

/**
 * Whether a Wi-Fi-only hold may be overridden with "Download now on mobile data". Not while another rule
 * that holds downloads (charger, battery, schedule, storage, VPN...) is also on: the override would not start it.
 */
export function wifiOverrideAllowed(blocks: readonly ActiveBlock[] | undefined): boolean {
  return !(blocks ?? []).some((b) => b.tag !== 'wifi_only' && b.tag !== 'seed_metered');
}

/**
 * The hold a row should name. A Wi-Fi hold with no network at all is an offline wait: the engine keeps the hold
 * closed, only the words change. Mobile data without working internet still lists the Wi-Fi block, so Wi-Fi only
 * stays the real reason there.
 */
export function displayHold(pausedBy: string | null | undefined, blocks: readonly ActiveBlock[] | undefined): string | null | undefined {
  if (pausedBy !== 'wifi_only') return pausedBy;
  const list = blocks ?? [];
  return list.some((b) => b.tag === 'offline') && !list.some((b) => b.tag === 'wifi_only') ? 'offline' : pausedBy;
}

export interface HeldItem {
  finished: boolean;
  paused: boolean;
  queued: boolean;
  downloading: boolean;
  pausedBy?: string | null;
}

const NOT_A_RULE = new Set(['user', 'seed_limit', 'files_missing', 'files_foreign', 'files_mismatch', 'files_changed', 'storage_unavailable', 'no_peers']);

/**
 * Every reason that holds this item, for the "Why it's paused" block. Lists each active block that
 * applies (not only the tag the item carries), then the queue. A user pause is not explained by blocks.
 */
export function reasonsForItem(item: HeldItem, blocks: readonly ActiveBlock[], queueLimit?: number, nowMs?: number): Reason[] {
  if (item.finished) return [];
  const ctx: BlockContext = { blocks, queueLimit, nowMs };
  const out: Reason[] = [];
  const add = (key: string) => {
    if (out.some((r) => r.key === key)) return;
    const r = reasonFor(key, ctx);
    if (r) out.push(r);
  };
  const own = item.pausedBy ?? null;
  const ruleHeld = item.paused && !!own && !NOT_A_RULE.has(own);
  const offlineRunning = item.downloading && blocks.some((b) => b.tag === 'offline');
  if (ruleHeld || offlineRunning) {
    for (const b of sortBlocks(blocks)) if (b.tag !== 'seed_metered') add(b.tag);
    if (ruleHeld && own !== 'seed_metered') add(displayHold(own, blocks) as string);
    out.sort((a, b) => rank(a.key) - rank(b.key));
  }
  if (item.queued) add('queued');
  return out;
}
