#!/usr/bin/env node
// "מה העוזר יכול לעשות" copy helpers (pure TS, no network). Needs Node 22.18+.
process.removeAllListeners('warning');
let failed = 0;
function check(name, cond, extra) {
  if (cond) console.log(`  ok   ${name}`);
  else {
    failed++;
    console.error(`  FAIL ${name}${extra !== undefined ? ` (${JSON.stringify(extra)})` : ''}`);
  }
}

async function main() {
  const v = await import('../utils/assistant/chatView.ts');
  console.log('capabilities: copy');
  check('title', v.CAPABILITIES_TITLE === 'מה העוזר יכול לעשות');
  check('6 can, 4 cannot', v.CAN_DO.length === 6 && v.CANT_DO.length === 4);
  check('no hashes or jargon words', ![...v.CAN_DO, ...v.CANT_DO].some((t) => /infohash|pipeline|JSON/i.test(t)));

  console.log('capabilities: facts');
  const a = v.capabilitiesFacts({ modelName: 'Llama 3.3 70B (free)', providerName: 'Groq' });
  check('model line', a[0] === 'מודל: Llama 3.3 70B (free) דרך Groq.', a[0]);
  check('7 lines', a.length === 7);
  check('no model name falls back to Auto', v.capabilitiesFacts({ providerName: 'OpenRouter' })[0] === 'מודל: אוטומטי (כל מודל חינמי) דרך OpenRouter.');
  check('blank model name falls back', v.capabilitiesFacts({ modelName: '  ', providerName: 'OpenRouter' })[0].startsWith('מודל: אוטומטי'));
  check('other providers say default model, not Auto', v.capabilitiesFacts({ providerName: 'Groq' })[0] === "מודל: ברירת המחדל של הספק דרך Groq.");
  check('context only when known', v.capabilitiesFacts({ providerName: 'X', contextLabel: '128K' })[0].endsWith('אורך הקשר: 128K.') && !a[0].includes('אורך הקשר'));
  check('limits line', a[1] === 'לכל הודעה אפשר להשתמש בעד 6 בקשות למודל, 8 הפעלות כלים ו-2 כרטיסים. רק אחד מהכרטיסים יכול למחוק.');

  console.log('capabilities: auto open');
  check('opens when ready and unseen', v.shouldAutoOpenCapabilities('ready', null) === true);
  check('not when seen', v.shouldAutoOpenCapabilities('ready', 5) === false);
  check('not when gated', v.shouldAutoOpenCapabilities('noKey', null) === false);

  if (failed) {
    console.error(`${failed} failed`);
    process.exit(1);
  }
  console.log('all passed');
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
