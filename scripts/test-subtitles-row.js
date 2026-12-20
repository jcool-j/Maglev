#!/usr/bin/env node
// The Subtitles row on the download page. The phase to line/button table, the season-pack
// count, when the row shows, the sheet's initial event, and the wiring on both pages. Pure: no rendering.
process.removeAllListeners('warning');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
let failed = 0;
function check(name, cond) {
  if (cond) console.log(`  ok   ${name}`);
  else {
    failed++;
    console.error(`  FAIL ${name}`);
  }
}

(async () => {
  const M = await import('../components/subtitles/rowModel.ts');
  const copy = await import('../utils/subtitles/copy.ts');
  const SM = await import('../components/subtitles/sheetMachine.ts');
  const base = { fileListKnown: true, started: true, canOpenSheet: true };
  const row = (o) => M.rowModel({ ...base, ...o });
  const btn = (m) => (m.button ? `${m.button.label}/${m.button.action}` : null);

  console.log('[table]');
  let m = row({ started: false });
  check('no request, no bytes: muted "כשהקובץ הזה יתחיל", no button', m.line === 'כשהקובץ הזה יתחיל' && m.muted && m.button === null);
  m = row({});
  check('no request, bytes: "עוד לא התבקשו" + Find', m.line === 'עוד לא התבקשו' && btn(m) === 'מצא/find');
  m = row({ phase: 'queued', fileListKnown: false });
  // While the automatic search runs, the sheet can take over and show rows as they come; Cancel moves to the second button.
  const cancelExtra = (m) => m.extra?.label === 'ביטול' && m.extra?.action === 'cancel';
  check('queued, no file list: "מתחיל כשרשימת הקבצים מגיעה" + Pick now, Cancel beside it', m.line === 'מתחיל כשרשימת הקבצים מגיעה' && btn(m) === 'בחר עכשיו/pick' && cancelExtra(m));
  m = row({ phase: 'queued' });
  check('queued: "ממתין לקובץ" + Pick now, Cancel beside it', m.line === 'ממתין לקובץ' && btn(m) === 'בחר עכשיו/pick' && cancelExtra(m) && m.glyph === 'getting' && m.start === 'results');
  m = row({ phase: 'searching' });
  check('searching: "משיג כתוביות…" + Pick now, Cancel beside it', m.line === 'משיג כתוביות…' && btn(m) === 'בחר עכשיו/pick' && cancelExtra(m));
  m = row({ phase: 'saved', language: 'en' });
  check('saved: "English · מתאים לגרסה הזו" + Change, saved badge', m.line === 'English · מתאים לגרסה הזו' && btn(m) === 'שנה/find' && m.glyph === 'saved' && m.start === 'results');
  m = row({ phase: 'needs-pick' });
  check('needs-pick: "נמצאה התאמה קרובה" + Pick one, on results, ? badge', m.line === 'נמצאה התאמה קרובה' && btn(m) === 'בחר אחת/pick' && m.start === 'results' && m.glyph === 'needs-look');
  m = row({ phase: 'needs-pick', otherLang: 'fr' });
  check('needs-pick in another language: "נמצאו רק בשפה French"', m.line === 'נמצאו רק בשפה French' && btn(m) === 'בחר אחת/pick');
  m = row({ phase: 'none' });
  check('none: "אין התאמה עדיין" + Edit name, opens the name field', m.line === 'אין התאמה עדיין' && btn(m) === 'ערוך שם/edit-name' && m.start === 'edit-name');
  m = row({ phase: 'has-already', language: 'de' });
  check('has-already: "כבר יש כתוביות בשפה German" + Find more', m.line === 'כבר יש כתוביות בשפה German' && btn(m) === 'מצא עוד/find');
  m = row({ phase: 'offline' });
  check('offline: "ממתין לאינטרנט", no button', m.line === 'ממתין לאינטרנט' && m.button === null);
  m = row({ phase: 'limited' });
  check('limited: "מקור עסוק · ינסה שוב בקרוב", no button', m.line === 'מקור עסוק · ינסה שוב בקרוב' && m.button === null);
  m = row({ phase: 'skipped' });
  check('skipped: "Skipped" + Find', m.line === 'דולג' && btn(m) === 'מצא/find');

  console.log('[no request: the stored state stands in]');
  m = row({ stored: { state: 'saved', lang: 'es' } });
  check('stored saved reads as saved, in Spanish', m.line === 'Spanish · מתאים לגרסה הזו' && btn(m) === 'שנה/find');
  m = row({ stored: { state: 'needs-look', lang: 'en' } });
  check('stored needs-look reads as needs-pick', btn(m) === 'בחר אחת/pick');
  m = row({ stored: { state: 'getting', lang: 'en' } });
  check('stored getting has nothing to cancel, but the sheet can still open', m.line === 'משיג כתוביות…' && btn(m) === 'בחר עכשיו/pick' && !m.extra);
  check('a request wins over the stored state', row({ phase: 'none', stored: { state: 'saved', lang: 'en' } }).line === 'אין התאמה עדיין');

  console.log('[sheet-opening buttons need a target]');
  check('no target: Find, Change, Pick one and Edit name give no button', ['find', 'saved', 'needs-pick', 'none', 'skipped'].every((p) => (p === 'find' ? row({ canOpenSheet: false }) : row({ canOpenSheet: false, phase: p })).button === null));
  check('Cancel works without a target', btn(row({ canOpenSheet: false, phase: 'searching' })) === 'ביטול/cancel');

  console.log('[season pack]');
  const files = { a: { phase: 'saved', tries: 1 }, b: { phase: 'needs-pick', tries: 1 }, c: { phase: 'needs-pick', tries: 1 }, d: { phase: 'queued', tries: 0 } };
  const pack = M.packCounts(files);
  check('counts per file', pack.total === 4 && pack.saved === 1 && pack.needYou === 2);
  check('one video is not a pack', M.packCounts({ a: { phase: 'saved', tries: 1 } }) === null && M.packCounts(undefined) === null);
  m = row({ phase: 'needs-pick', pack: { total: 10, saved: 8, needYou: 2 }, canOpenSheet: false });
  check('"8 מתוך 10 נשמרו · 2 דורשים את תשומת לבך" + See all (no single target needed)', m.line === '8 מתוך 10 נשמרו · 2 דורשים את תשומת לבך' && btn(m) === 'הצג הכול/see-all');
  check('one needing you reads "needs"', copy.rowPackLine({ saved: 9, total: 10, needYou: 1 }) === '9 מתוך 10 נשמרו · 1 דורש את תשומת לבך' && copy.rowPackLine({ saved: 10, total: 10, needYou: 0 }) === '10 מתוך 10 נשמרו');
  check('a skipped pack is just Skipped', row({ phase: 'skipped', pack: { total: 3, saved: 0, needYou: 0 } }).line === 'דולג');

  console.log('[accessibility]');
  check('"Subtitles, {line}, button {label}"', row({ phase: 'needs-pick' }).a11y === 'כתוביות, נמצאה התאמה קרובה, כפתור בחר אחת');
  check('no button: no "button" word', row({ phase: 'offline' }).a11y === 'כתוביות, ממתין לאינטרנט');

  console.log('[when the row shows]');
  const vid = (path, progressBytes, length = 1000) => ({ path, length, progressBytes, included: true, priority: 'normal', index: 0 });
  const avail = { master: true, sourcesOn: 1 };
  const t = { finished: false, folder: '/storage/emulated/0/Download/Maglev' };
  let f = M.torrentRowFacts(t, [vid('Film.mkv', 10)], avail, false);
  check('one video with bytes: shows, started, opens the sheet', f.show && f.started && f.canOpenSheet && f.file.path === 'Film.mkv');
  f = M.torrentRowFacts(t, [vid('Film.mkv', 0)], avail, false);
  check('one video, no bytes: shows, not started, sheet disabled', f.show && !f.started && !f.canOpenSheet);
  f = M.torrentRowFacts(t, [vid('S01E01.mkv', 10), vid('S01E02.mkv', 0)], avail, true);
  check('a pack shows with no single target', f.show && f.started && !f.canOpenSheet && f.file === null);
  check('no video: no row', !M.torrentRowFacts(t, [vid('album.flac', 10)], avail, false).show);
  check('master off: no row', !M.torrentRowFacts(t, [vid('Film.mkv', 10)], { master: false, sourcesOn: 1 }, false).show);
  check('no source on: no row', !M.torrentRowFacts(t, [vid('Film.mkv', 10)], { master: true, sourcesOn: 0 }, false).show);
  const d = { state: 'downloading', name: 'Clip.mp4', folder: '/storage/emulated/0/Download/Maglev', downloaded: 500 };
  check('link page: a video with bytes shows and opens', M.downloadRowFacts(d, avail).show && M.downloadRowFacts(d, avail).canOpenSheet);
  check('link page: not started shows, disabled', M.downloadRowFacts({ ...d, downloaded: 0 }, avail).show && !M.downloadRowFacts({ ...d, downloaded: 0 }, avail).started);
  check('link page: not a video, switch off, joining stream: no row', !M.downloadRowFacts({ ...d, name: 'a.zip' }, avail).show && !M.downloadRowFacts(d, { master: false, sourcesOn: 1 }).show && !M.downloadRowFacts({ ...d, muxNeeded: true }, avail).show);

  console.log('[the sheet opens where the row says]');
  let s = SM.sheetReducer(SM.CLOSED, { type: 'OPEN', languages: ['en'], needsNotice: false });
  check('default: results step, field closed', s.phase === 'searching' && !s.editing);
  s = SM.sheetReducer(SM.CLOSED, { type: 'OPEN', languages: ['en'], needsNotice: false, editName: 'Casino Royale 2006' });
  check('editName: the 42 field is open with that text', s.editing && s.draft === 'Casino Royale 2006' && s.phase === 'searching');
  s = SM.sheetReducer(SM.CLOSED, { type: 'OPEN', languages: ['en'], needsNotice: true, editName: 'x' });
  s = SM.sheetReducer(s, { type: 'NOTICE_CONTINUE' });
  check('editName survives the one-time notice', s.editing && s.draft === 'x');

  console.log('[wiring]');
  const row_ = read('components/subtitles/SubtitlesRow.tsx');
  check('row reads useRequestPhases, skipSubtitles for Cancel, and the stored state', /useRequestPhases\(/.test(row_) && /skipSubtitles\(requestKey\)/.test(row_) && /stateFor\(/.test(row_));
  check('row: plain, no box (the card styles carry no border or background), 44 dp button, whole row pressable, shared state badge', !/(?:card|cardColumn|cardRow): \{[^}]*(?:borderWidth|backgroundColor|borderColor)/.test(row_) && /minWidth: (?:44|touch\.min), minHeight: (?:44|touch\.min)/.test(row_) && /<PressableScale onPress=\{act\}/.test(row_) && /SubtitleBadge/.test(row_));
  check('row: theme roles only, no hex, no warning colour', !/#[0-9A-Fa-f]{3,6}\b/.test(row_) && !/colors\.warning/.test(row_));
  check('card icon exports the badge the row reuses', /export function SubtitleBadge/.test(read('components/subtitles/SubtitleCardIcon.tsx')));
  const tp = read('app/torrent/[id].tsx');
  const dp = read('app/download/[id].tsx');
  check('torrent page: row sits right after WhyStuck, before the next block', /<WhyStuck[^\n]*\n\n\s*\{subtitleRow\.show \? \(\s*<SubtitlesRow/.test(tp));
  check('link page: row sits right after WhyStuck', /<WhyStuck model=\{whyModel\} \/> : null\}\n\n\s*\{\/\*[^\n]*\*\/\}\n\s*\{subtitleRow\.show \? \(\s*<SubtitlesRow/.test(dp));
  check('both pages reuse their one SubtitleSheet, passing `initial`', (tp.match(/<SubtitleSheet/g) || []).length === 1 && (dp.match(/<SubtitleSheet/g) || []).length === 1 && /initial=\{subtitleStart\}/.test(tp) && /initial=\{subtitleStart\}/.test(dp));
  check('torrent page: "See all" opens MultiSubtitleSheet in status mode', /<MultiSubtitleSheet[\s\S]*mode="status"/.test(tp));
  const sheet = read('components/subtitles/SubtitleSheet.tsx');
  check('sheet: optional `initial` prop sends editName on open', /initial\?: 'results' \| 'edit-name'/.test(sheet) && /editName: initial === 'edit-name'/.test(sheet));
  check('row copy lives in copy.ts', /ROW_BUTTONS/.test(read('utils/subtitles/copy.ts')) && !/'עוד לא התבקשו'/.test(row_));
  check('npm test runs this file', /test-subtitles-row\.js/.test(read('package.json')));

  if (failed) {
    console.error(`${failed} failed`);
    process.exit(1);
  }
  console.log('subtitles row: all passed');
})();
