const assert = require('node:assert/strict');
const harness = require('./h.js');

(async () => {
  const errors = [];
  const {pg, br} = await harness({
    beforeLoad: page => { page.on('pageerror', e => errors.push(e.message)); }
  });
  try {
    await harness.ready(pg);
    for (const width of [320, 390, 768]) {
      await pg.setViewportSize({width, height: 844});
      for (const mode of ['plain', 'theme', 'locked']) {
        const styles = await pg.evaluate(mode => {
          openModal('<h3>毛很多</h3><p class="lead">小島測試</p>', mode === 'locked',
            mode === 'theme' ? '#ffaabb' : null);
          return ['#modal', '#sheet', '#sheet h3', '#sheet .lead', '#sheet .xclose'].map(sel => {
            const el = document.querySelector(sel);
            if (!el) return null;
            const s = getComputedStyle(el);
            return [s.display, s.backgroundColor, s.color, s.padding, s.margin,
              s.fontSize, s.fontWeight, s.zIndex, s.width, s.height];
          });
        }, mode);
        console.log(width, mode, JSON.stringify(styles));
        assert.equal(styles[0][0], 'flex');
        assert.equal(styles[1][3], '20px 18px 26px');
        assert.equal(styles[2][6], '700');
        assert.equal(styles[3][5], '13px');
        if (mode === 'locked') {
          assert.equal(styles[4], null);
          await pg.locator('#modal').click({position:{x:5,y:5}});
          assert(await pg.locator('#modal').isVisible());
          await pg.evaluate(() => closeModal());
        } else {
          await pg.locator('#sheet .xclose').click();
        }
        assert(await pg.locator('#modal').isHidden());
        assert.equal(await pg.locator('#sheet > *').count(), 0);
      }
    }
    assert.deepEqual(errors, []);
  } finally { await br.close(); }
})().catch(e => { console.error(e); process.exit(1); });
