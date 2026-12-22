#!/usr/bin/env node
// Error banner mapping must match the table rows exactly.
// Needs Node 22.18+ (runs the TypeScript source directly via type stripping).

process.removeAllListeners('warning');

let failed = 0;
function check(name, cond, extra) {
  if (cond) console.log(`  ok   ${name}`);
  else {
    failed++;
    console.error(`  FAIL ${name}${extra ? ` (${extra})` : ''}`);
  }
}

function same(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

async function main() {
  const { actionsFor, debridActionsFor } = await import('../components/detail/errorActions.ts');
  const none = {};

  const rows = [
    ['DISK_FULL', none, { message: "האחסון מלא.", primary: 'freeSpace', secondary: 'move' }],
    ['PERMISSION', none, { message: "Maglev לא יכול לכתוב בתיקייה הזו.", primary: 'pickFolder' }],
    ['FILES_MISSING', none, { message: 'חלק מהקבצים חסרים.', primary: 'filesMissing' }],
    ['storage_unavailable', { pausedBy: 'storage_unavailable' }, { message: "כרטיס ה-SD לא נמצא.", primary: 'none', secondary: 'move' }],
    ['storage_full', { pausedBy: 'storage_full' }, { message: "האחסון מלא.", primary: 'freeSpace', secondary: 'move' }],
    ['NETWORK', none, { message: "לא ניתן להתחבר לאף עמית כרגע.", primary: 'retry' }],
    ['TRACKER', none, { message: "לא ניתן להתחבר לאף עמית כרגע.", primary: 'retry' }],
    ['INTERNAL', none, { message: 'משהו השתבש.', primary: 'retry', secondary: 'recheck' }],
    ['SOMETHING_NEW', none, { message: 'משהו השתבש.', primary: 'retry', secondary: 'recheck' }],
  ];

  for (const [code, ctx, expected] of rows) {
    const got = actionsFor(code, ctx);
    check(`${code} maps to its table row`, same(got, expected), JSON.stringify(got));
  }

  check('unknown code uses INTERNAL row', same(actionsFor('???', none), actionsFor('INTERNAL', none)));

  // Debrid: every code in the design's error table has a message and a way out, and an unknown code reads as DEBRID_UNKNOWN.
  const debrid = [
    ['DEBRID_SIGN_IN', { message: 'נותקת מהחשבון ב-TorBox', primary: 'signIn', secondary: 'maglev' }],
    ['DEBRID_CONFIRM', { message: 'נדרש אישור לכניסה לחשבון ב-TorBox', primary: 'retry', secondary: 'maglev' }],
    ['DEBRID_ACCOUNT_CLOSED', { message: 'החשבון ב-TorBox נסגר', primary: 'disconnect', secondary: 'maglev' }],
    ['DEBRID_PLAN', { message: "המינוי שלך ב-TorBox לא מאפשר את הפעולה הזאת", primary: 'maglev', secondary: 'remove' }],
    ['DEBRID_PLAN_NO_APPS', { message: "המינוי שלך ב-TorBox לא מאפשר שימוש מאפליקציות", primary: 'maglev', secondary: 'remove' }],
    ['DEBRID_TOO_LARGE', { message: 'הקובץ גדול מדי למינוי שלך ב-TorBox', primary: 'maglev', secondary: 'remove' }],
    ['DEBRID_LIMIT', { message: 'אין מקום פנוי בחשבון TorBox שלך', primary: 'retry', secondary: 'maglev' }],
    ['DEBRID_QUOTA', { message: "ניצלת את מכסת ההורדות היומית ב-TorBox", primary: 'retry', secondary: 'maglev' }],
    ['DEBRID_UNAVAILABLE', { message: "אין תשובה מ-TorBox", primary: 'maglev' }],
    ['DEBRID_FAILED', { message: "לא ניתן היה לקבל את הtorrent דרך TorBox", primary: 'maglev', secondary: 'remove' }],
    ['DEBRID_REFUSED', { message: 'הtorrent נדחה על ידי TorBox', primary: 'maglev', secondary: 'remove' }],
    ['DEBRID_NETWORK_REFUSED', { message: "לא ניתן להשתמש ברשת הזאת עם TorBox", primary: 'retry', secondary: 'maglev' }],
    ['DEBRID_GONE', { message: 'הtorrent כבר לא נמצא ב-TorBox', primary: 'resend', secondary: 'maglev' }],
    ['DEBRID_OTHER_ACCOUNT', { message: 'ההעברה נשלחה דרך חשבון אחר ב-TorBox', primary: 'resend', secondary: 'remove' }],
    ['DEBRID_UNKNOWN', { message: 'אירעה שגיאה ב-TorBox', primary: 'retry', secondary: 'maglev' }],
  ];
  for (const [code, expected] of debrid) {
    const got = debridActionsFor(code, 'torbox');
    check(`${code} maps to its debrid row`, same(got, expected), JSON.stringify(got));
  }
  check('unknown debrid code reads as DEBRID_UNKNOWN', same(debridActionsFor('DEBRID_NEW_THING', 'torbox'), debridActionsFor('DEBRID_UNKNOWN', 'torbox')));
  check('every debrid code offers Download with Maglev or a way out', debrid.every(([c]) => debridActionsFor(c, 'alldebrid').primary));

  if (failed) {
    console.error(`\n${failed} failed`);
    process.exit(1);
  }
  console.log('\nerror-actions tests passed');
}
main();
