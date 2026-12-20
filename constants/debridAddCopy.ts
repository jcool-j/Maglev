import { debridSettingsCopy } from './debridSettingsCopy';

/**
 * Words for the "Download with" choice on Add torrent. Service names come from the one table in utils/debridCopy.ts.
 * Kept apart from the Settings and Transfers words so the three screens can change without touching each other.
 */
export const debridAddCopy = {
  directLabel: debridSettingsCopy.directLabel,
  debridLabel: debridSettingsCopy.debridLabel,
  /** The caption under the one-line choice: it follows what is picked. */
  directCaption: debridSettingsCopy.directCaption,
  debridCaption: debridSettingsCopy.debridCaption,
  choiceLabel: "הורד באמצעות",
  serviceSheetTitle: "שירות Debrid",
  chooseService: "בחר שירות",
  checking: (service: string) => `בודק את ${service}`,
  ready: (service: string) => `מוכן ב-${service}`,
  checkFailed: (service: string) => `לא ניתן היה לבדוק את ${service}`,
  willCheck: (service: string) => `${service} יבדוק אם יש לו את זה.`,
  notThereTitle: (service: string) => `${service} עוד אין את זה`,
  notThereBody: (service: string) =>
    `${service} יכול להביא את זה בשבילך, וזה משתמש באחת מההורדות הפעילות שלך שם. או שאפשר להוריד ישירות ממי ששיתף אותו.`,
  fetchIt: (service: string) => `הבא את זה ב-${service}`,
  sendTo: (service: string) => `שלח אל ${service}`,
  /** The preview's main button once the service has the files. */
  startDownload: (size: string) => `התחל הורדה · ${size}`,
  download: "הורד",
  sent: (service: string) => `נשלח אל ${service}.`,
  useMaglev: (service: string) => `${service} אין את זה. מוריד ישירות.`,
  sizeUnknown: (service: string) => `הגודל לא ידוע עד שיהיה ל-${service} has it`,
  fileOnly: (service: string) => `${service} עדיין לא יכול לקבל קובץ torrent. הורד אותו ישירות במקום.`,
  sendFailed: (service: string) => `לא ניתן היה לשלוח את זה אל ${service}.`,
  alreadyThere: "ה-torrent הזה כבר בהעברות.",
  /** The saved default service is signed out: Add torrent waits instead of reading the magnet from peers. */
  signInAgainTitle: (service: string) => `${service} דורש שתיכנס שוב`,
  /** The accounts could not be read, so Maglev can't tell whether the default service works. */
  unreadableTitle: (service: string) => `לא ניתן היה לטעון את החשבון שלך ב-${service} account`,
  blockedBody: (service: string) => `Torrents מוגדרים להורדה עם ${service}. היכנס כדי להמשיך להשתמש בו, או הורד את זה ישירות.`,
  signIn: "היכנס",
  downloadDirectly: debridSettingsCopy.downloadDirectly,
} as const;
