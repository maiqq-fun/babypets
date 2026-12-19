// Exercise the registered poll without waiting 45 seconds. Only the test page
// overrides visibility. The real-time cadence check remains in sync.js.
const assert = require('node:assert/strict');
const harness = require('./h.js');

(async () => {
  const errors = [];
  const {pg, br} = await harness({beforeLoad: async page => {
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => {
      const interval = window.setInterval;
      window.testPolls = [];
      window.setInterval = function (fn, delay, ...args) {
        if (delay === 45000) {
          testPolls.push(fn);
          return interval(() => {}, delay);
        }
        return interval(fn, delay, ...args);
      };
    });
  }});
  try {
    await harness.ready(pg);
    await pg.waitForFunction(() => !syncing);
    const counts = await pg.evaluate(async () => {
      if (testPolls.length !== 1) throw Error('Unexpected poll count: ' + testPolls.length);
      const original = api;
      let calls = 0;
      api = function (action, ...args) {
        if (action === 'getState') calls++;
        return original(action, ...args);
      };
      const result = {};
      function check(name, visibility, modal, resume = false) {
        Object.defineProperty(document, 'visibilityState', {configurable:true, value:visibility});
        if (modal) openModal('<h3>同步測試</h3>');
        else closeModal();
        const before = calls;
        if (resume) document.dispatchEvent(new Event('visibilitychange'));
        else testPolls[0]();
        result[name] = calls - before;
      }
      check('background', 'hidden', false);
      check('both', 'hidden', true);
      check('modal', 'visible', true);
      check('foreground', 'visible', false);
      check('inFlight', 'visible', false);
      window.testResume = () => {
        check('resume', 'visible', true, true);
        return result.resume;
      };
      return result;
    });
    await pg.waitForFunction(() => !syncing);
    counts.resume = await pg.evaluate(() => testResume());
    await pg.waitForFunction(() => !syncing);
    console.log(counts);
    assert.deepEqual(counts, {background:0, both:0, modal:0, foreground:1, inFlight:0, resume:1});
    assert.deepEqual(errors, []);
  } finally { await br.close(); }
})().catch(e => { console.error(e); process.exit(1); });
