// Expo config plugin (Hebrew fork): make the app right-to-left from the very first launch.
// 1. AndroidManifest: android:supportsRtl="true" so the system mirrors layouts.
// 2. MainApplication.onCreate: tell React Native to allow and force RTL before any JS runs. Doing it natively
//    avoids the "first launch is LTR, restart needed" problem of calling I18nManager.forceRTL from JS.
// Idempotent.
const { withAndroidManifest, withMainApplication } = require('expo/config-plugins');

const MARK = '// maglev-hebrew-rtl';
const SNIPPET =
  `    ${MARK}\n` +
  '    com.facebook.react.modules.i18nmanager.I18nUtil.getInstance().allowRTL(this, true)\n' +
  '    com.facebook.react.modules.i18nmanager.I18nUtil.getInstance().forceRTL(this, true)\n';

function withHebrewRtl(config) {
  config = withAndroidManifest(config, (c) => {
    const app = c.modResults.manifest.application?.[0];
    if (app) {
      app.$ = app.$ || {};
      app.$['android:supportsRtl'] = 'true';
    }
    return c;
  });
  config = withMainApplication(config, (c) => {
    let src = c.modResults.contents;
    if (src.includes(MARK)) return c;
    const re = /(override fun onCreate\(\)\s*\{\s*\n\s*super\.onCreate\(\)\s*\n)/;
    if (!re.test(src)) {
      throw new Error('withHebrewRtl: could not find MainApplication.onCreate to patch');
    }
    c.modResults.contents = src.replace(re, `$1${SNIPPET}`);
    return c;
  });
  return config;
}

module.exports = withHebrewRtl;
