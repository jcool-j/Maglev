#!/usr/bin/env node
// Translation regression: protect values that code consumes separately from what is displayed.
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.join(__dirname, '..');

function parsed(relativePath) {
  return ts.createSourceFile(relativePath, fs.readFileSync(path.join(root, relativePath), 'utf8'), ts.ScriptTarget.Latest, true);
}
function find(tree, predicate) {
  const result = [];
  function visit(node) {
    if (predicate(node)) result.push(node);
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return result;
}

async function main() {
  const { fontStyleCopy, pageMenuCopy, folderViewCopy, transferStatusCopy } = await import('../constants/copy.ts');
  const { hebrewLanguageName } = await import('../utils/subtitles/languageDisplay.ts');
  const { CATEGORY_ORDER } = await import('../utils/search/types.ts');
  const { languageName, normalizeLanguage } = await import('../utils/subtitles/languages.ts');
  const { videoSitesCopy } = await import('../constants/selfUpdateCopy.ts');
  const { formatEta, etaLabelSecs } = await import('../utils/rates.ts');
  const { fontFamilies, FONT_SLOTS } = await import('../constants/fontStyles.ts');
  const { bulkSummary } = await import('../utils/bulkSummary.ts');
  const { debridSheetCopy } = await import('../constants/debridSettingsCopy.ts');
  const { TIPS, TIP_TOPICS } = await import('../constants/tipsCopy.ts');
  const { SETTINGS_INDEX, searchSettings, settingDisplay, settingFocusTarget } = await import('../utils/settingsIndex.ts');
  const { settingsHebrew } = await import('../constants/settingsHebrew.ts');
  const { pickAnchor, rowKey, sectionKey } = await import('../components/settings/settingsFocusMatch.ts');
  const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8')).expo;

  assert.deepEqual(fontStyleCopy.options.map(({ value }) => value), ['clean', 'retro', 'mono']);
  for (const { value, title } of fontStyleCopy.options) {
    assert.match(title, /\p{Script=Hebrew}/u);
    assert.ok(FONT_SLOTS.every((slot) => fontFamilies[value]?.[slot]));
  }

  for (const [mode, verb] of [['Ask', 'שאל'], ['Allow', 'אפשר'], ['Block', 'חסום']]) {
    assert.equal(pageMenuCopy.popupsSummary(mode), `חלונות קופצים: ${verb}`);
  }
  // Every Search and provider-settings chip uses the complete Hebrew display map, not the provider IDs.
  const categoryMeta = parsed('components/search/meta.ts');
  const categoryMaps = find(categoryMeta, (n) => ts.isVariableDeclaration(n) && n.name.getText(categoryMeta) === 'CATEGORY_LABEL');
  assert.equal(categoryMaps.length, 1);
  const props = categoryMaps[0].initializer.properties;
  assert.deepEqual(props.map((p) => p.name.getText(categoryMeta)), CATEGORY_ORDER);
  assert.deepEqual(props.map((p) => p.initializer.text), [
    'הכול', 'סרטים', 'סדרות', 'אנימה', 'מוזיקה', 'אפליקציות', 'משחקים', 'ספרים', 'אחר', 'למבוגרים',
  ]);
  for (const view of ['app/(tabs)/search.tsx', 'app/settings/search-providers.tsx', 'components/search-providers/ProviderSheet.tsx']) {
    assert.match(parsed(view).getFullText(), /label=\{CATEGORY_LABEL\[c\]\}/, `${view} must use the localized label`);
  }
  assert.match(parsed('app/(tabs)/search.tsx').getFullText(), /updatePrefs\(\{ lastCategory: c \}\)/);
  const browser = parsed('app/browser.tsx');
  const popup = find(browser, (n) => ts.isCallExpression(n) && n.expression.getText(browser) === 'pageMenuCopy.popupsSummary');
  assert.equal(popup.length, 1);
  assert.deepEqual(find(popup[0].arguments[0], ts.isStringLiteral).map((n) => n.text), ['allow', 'Allow', 'block', 'Block', 'Ask']);

  const transfers = parsed('app/(tabs)/index.tsx');
  const verbs = find(transfers, (n) => ts.isCallExpression(n) && n.expression.getText(transfers) === 'bulk')
    .map((n) => n.arguments[0]).filter(ts.isStringLiteral).map((n) => n.text);
  assert.deepEqual([...new Set(verbs)].sort(), ['Deleted', 'Paused', 'Resumed']);
  for (const verb of verbs) {
    assert.equal(bulkSummary(verb, [true, true]), null);
    assert.match(bulkSummary(verb, [true, false]), /1.*1/u);
    assert.match(bulkSummary(verb, [false, false]), /2/u);
    assert.doesNotMatch(bulkSummary(verb, [false, false]), /undefined|NaN|Paused|Resumed|Deleted|pause|resume|delete/u);
  }

  assert.deepEqual(debridSheetCopy.codeWord, { torbox: 'code', alldebrid: 'PIN', realdebrid: 'code', offcloud: 'code' });
  assert.match(debridSheetCopy.copied(debridSheetCopy.codeWord.alldebrid), /PIN/u);
  assert.doesNotMatch(debridSheetCopy.copied(debridSheetCopy.codeWord.torbox), /\b(?:PIN|code)\b/u);
  const account = parsed('components/settings/DebridAccountSheet.tsx');
  assert.equal(find(account, (n) => ts.isBinaryExpression(n) && ts.isStringLiteral(n.right) && n.left.getText(account) === 'word' && n.right.text === 'PIN').length, 1);

  // Display adaptation must never change the values used by ETA hysteresis.
  const canonicalEta = formatEta(180, null);
  assert.equal(canonicalEta, '3 min');
  assert.equal(etaLabelSecs(canonicalEta), 180);
  assert.equal(formatEta(185, canonicalEta), canonicalEta);
  assert.equal(transferStatusCopy.etaLeft(canonicalEta), 'נותרו 3 דק׳');
  assert.equal(transferStatusCopy.etaLeft('2 h 5 min'), 'נותרו 2 שע׳ 5 דק׳');
  assert.equal(transferStatusCopy.etaLeft('<1 min'), 'נותרו פחות מדקה');
  assert.equal(transferStatusCopy.etaLeft('over a day'), 'נותרו יותר מיום');

  const topicIds = new Set(TIP_TOPICS.map(({ id }) => id));
  assert.ok(TIPS.every(({ topic }) => topicIds.has(topic)));
  const torrent = parsed('app/torrent/[id].tsx');
  const folderModes = find(torrent, (n) => ts.isCallExpression(n) && n.expression.getText(torrent) === 'folderSpoken')
    .map((n) => n.arguments[5]).filter(Boolean);
  assert.ok(folderModes.some((n) => ts.isStringLiteral(n) && n.text === 'wanted'));
  assert.match(folderViewCopy.wanted.all, /\p{Script=Hebrew}/u);
  for (const entry of SETTINGS_INDEX) for (const label of [entry.title, entry.pageTitle, entry.section].filter(Boolean)) {
    assert.ok(Object.hasOwn(settingsHebrew, label), `Missing Hebrew setting label: ${label}`);
  }
  const shown = searchSettings('רטט')[0];
  assert.equal(shown.id, 'appearance-vibration');
  assert.equal(searchSettings('vibration')[0].id, shown.id);
  assert.equal(searchSettings('Wi-Fi בלבד')[0].id, 'network-wifi-only');
  assert.deepEqual(settingDisplay(shown), { title: 'רטט', pageTitle: 'מראה', section: undefined });
  const target = settingFocusTarget(shown);
  assert.equal(pickAnchor(target, [sectionKey('מראה'), rowKey('רטט'), rowKey('Vibration')]), rowKey('רטט'));
  assert.equal(pickAnchor(target, [rowKey('Vibration')]), rowKey('Vibration'));
  assert.equal(languageName('es-419'), 'Spanish (Latin America)');
  assert.equal(hebrewLanguageName('es-419'), 'ספרדית (אמריקה הלטינית)');
  assert.equal(normalizeLanguage('Español (Latinoamérica)'), 'es-419');
  assert.notEqual(hebrewLanguageName('zh-CN'), hebrewLanguageName('zh-TW'));
  assert.match(videoSitesCopy.results.failed("Couldn't save the new copy."), /לשמור/u);
  assert.doesNotMatch(videoSitesCopy.results.failed('Unknown diagnostic detail'), /Unknown/u);
  assert.ok(app.plugins.includes('./plugins/withHebrewRtl.js'));
  assert.equal(app.android.package, 'com.maglev');
  console.log('Hebrew display and internal-value checks passed.');
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
