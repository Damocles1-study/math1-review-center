'use strict'
const {chromium} = require('playwright')
const assert = require('node:assert/strict')
const base = (process.argv[2] || 'http://127.0.0.1:8000/').replace(/\/?$/, '/')

async function main() {
  const browser = await chromium.launch({channel: process.env.CHROME_CHANNEL || 'chrome'})
  try {
    const page = await browser.newPage({locale:'zh-CN', viewport:{width:1100, height:860}})
    const issues = []
    page.on('pageerror', e => issues.push(e.message))
    page.on('response', r => { if (r.status() >= 400) issues.push([r.status(),r.url()]) })
    async function open(path) {
      const response = await page.goto(base + path, {waitUntil:'load'})
      assert.ok(response.ok(), path)
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.locator('.katex-error').count(), 0)
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path)
      if (path.includes('?example=')) {
        assert.ok(await page.locator('.katex').count() > 0, path)
        const id = '#' + path.split('#')[1]
        await page.waitForFunction(sel => Math.abs(document.querySelector(sel).getBoundingClientRect().top) < 95, id, {timeout:5000})
      }
    }
    await open('')
    const links = await page.locator('nav[aria-label="交互实验"] a').evaluateAll(as => as.map(a => a.getAttribute('href')))
    assert.equal(links.length, 4)
    const [paths, vectors, normals, sums] = links
    await open(paths)
    assert.match(await page.innerText('#t1-say'), /0\.50000$/)
    assert.match(await page.innerText('#t1-verdict'), /二重极限不存在/)
    await page.click('#t1-path [data-p=lin]')
    assert.match(await page.innerText('#t1-verdict'), /不能说明极限存在/)
    await page.reload()
    assert.match(await page.innerText('#t1-say'), /0\.50000$/)
    await open(paths.replace('parabola', 'critical'))
    assert.match(await page.innerText('#t1-say'), /趋于 \+∞/)
    assert.equal(await page.innerText('#t1-tab td:last-child'), '6.30957')
    for (const [v,expected] of [[299,/＝ 0(?:\.0+)?$/],[300,/＝ 1\.00000$/],[301,/\+∞/]]) {
      await page.fill('#t1-k', String(v))
      assert.match(await page.innerText('#t1-say'), expected)
    }
    await page.click('#t1-path [data-p=par]')
    await page.fill('#t1-k', '-100')
    assert.match(await page.innerText('#t1-say'), /无定义/)
    assert.doesNotMatch(await page.innerText('#t1-verdict'), /二重极限不存在/)
    await open(vectors)
    assert.match(await page.innerText('#ge-read'), /λ = 4\.0000/)
    assert.ok(await page.isChecked('#ge-snap'))
    await page.uncheck('#ge-snap')
    await page.locator('#ge-svg1').click({position:{x:250,y:160}})
    assert.match(await page.innerText('#ge-read'), /不共线/)
    for (let i=0; i<6; i++) {
      await page.selectOption('#ge-preset', String(i))
      const fits = await page.evaluate(() => [...document.querySelectorAll('#ge-svg2 path')].every(path => {
        const b=path.getBBox()
        return b.x >= 0 && b.y >= 0 && b.x+b.width <= 320 && b.y+b.height <= 320
      }))
      assert.ok(fits, '椭圆不应越界')
    }
    await open(normals)
    assert.match(await page.textContent('#nout'), /0\.818595/)
    assert.ok(await page.evaluate(() => ['ncv1','ncv2'].every(id => {
      const c=document.getElementById(id)
      const p=c.getContext('2d').getImageData(0,0,c.width,c.height).data
      return new Set(p).size > 2
    })))
    await page.fill('#n_b','5')
    assert.match(await page.textContent('#nout'), /对称.*捷径/)
    await open(sums)
    assert.match(await page.innerText('#ed-tab'), /3\.4205\s+发散/)
    await page.click('[data-series=nlog2]')
    assert.match(await page.innerText('#ed-say'), /收敛/)
    await page.fill('#ed-k','3')
    assert.match(await page.innerText('#ed-tab'), /10\^3/)
    await page.setViewportSize({width:390,height:844})
    for (const url of links) await open(url)
    await open('备考手记/汇总.html#day03')
    await page.waitForFunction(() => Math.abs(document.getElementById('aday03').getBoundingClientRect().top) < 90, null, {timeout:5000})
    assert.equal(await page.locator('#ft a[href^="#day"]').count(),0)
    assert.deepEqual(issues, [])
    console.log('通过：四组直达预设、极限与无定义、六种矩阵、两幅正态图、级数对照、窄屏与旧手记定位')
  } finally { await browser.close() }
}
main().catch(e => { console.error(e); process.exitCode=1 })
