import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { renderChart } from './vals_charts.js';

function plot(type, data, options = {}) {
    const { chart, limit } = renderChart({ type, metric: '次数', data, ...options }, 'test');
    assert.doesNotMatch(chart, /NaN|Infinity|undefined/);
    const doc = JSDOM.fragment(chart);
    const numbers = [...doc.querySelectorAll('.value')];
    const rects = [...doc.querySelectorAll('rect')];
    return { limit, numbers, rects, doc };
}

test('bar dimensions and label centers follow the count and the new maximum', () => {
    const input = [['甲', 30], ['乙', 50]];
    const small = plot('bar', input);
    const large = plot('bar', [...input, ['丙', 100], ['丁', 80], ['戊', 20]]);
    assert.equal(large.limit, 2 * small.limit);
    assert.equal(large.numbers.length, 5);
    const attr = (p, key) => Number(p.rects[0].getAttribute(key));
    assert.ok(attr(large, 'height') < attr(small, 'height'));
    assert.ok(attr(large, 'width') < attr(small, 'width'));
    for (const p of [small, large]) {
        // The three-digit maximum needs a wider gutter. Check the proportion
        // against this chart's own last tick, not the other chart's width.
        const lastTick = [...p.doc.querySelectorAll('.num:not(.value)')].at(-1);
        const plotWidth = parseFloat(lastTick.style.left) - attr(p, 'x');
        assert.ok(Math.abs(attr(p, 'width') - plotWidth * 30 / p.limit) < 0.11);
        const { left, top } = p.numbers[0].style;
        assert.ok(Math.abs(parseFloat(top) - attr(p, 'y') - attr(p, 'height') / 2) < 0.11);
        assert.ok(parseFloat(left) > attr(p, 'x') + attr(p, 'width'));
    }
});

test('line labels clear steep segments and track their point across dataset sizes', () => {
    for (const count of [3, 12, 24]) {
        const { doc, numbers } = plot('line', Array.from({ length: count }, (_, i) => [`${i}`, i % 2 ? 100 : 0]));
        const point = doc.querySelector('circle');
        assert.equal(numbers.length, count);
        assert.equal(parseFloat(numbers[0].style.left), +point.getAttribute('cx'));
        assert.ok(parseFloat(numbers[0].style.top) < +point.getAttribute('cy') - 25);
    }
});

test('dumbbell keeps the original order and coincident endpoints; zero domains are valid', () => {
    const { rects, numbers } = plot('dumbbell', [['甲', 5, 1], ['乙', 0, 0]], { series: ['去程', '回程'] });
    assert.deepEqual(numbers.map(e => e.textContent), ['5', '1', '0', '0']);
    assert.equal(rects[1].getAttribute('width'), '0');
    assert.equal(plot('bar', [['甲', 0]]).rects[0].getAttribute('width'), '0');
    assert.equal(plot('line', [['甲', 0.01], ['乙', 0.03]]).limit, 0.03);
});

test('heatmap adapts to columns and escapes labels; rejects malformed or overcrowded charts', () => {
    const a = plot('heatmap', [['<img>', 0]], { columns: ['A'] });
    const b = plot('heatmap', [['<img>', 0, 1]], { columns: ['A', 'B'] });
    assert.equal(a.doc.querySelector('img'), null);
    assert.ok(parseFloat(b.numbers[0].style.left) < parseFloat(a.numbers[0].style.left));
    assert.throws(() => plot('heatmap', [['甲', 1]], { columns: ['A', 'B'] }), /2 个数值/);
    assert.throws(() => plot('line', []), /行数据/);
    assert.throws(() => plot('bar', [['甲', -1]]), /数值/);
    assert.throws(() => plot('line', Array(24).fill(['这个标签无法容纳', 1])), /标签过密/);
});

test('the CLI reproduces the offline gallery using only the template and input', t => {
    const dir = mkdtempSync(join(tmpdir(), 'vals-test-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const input = new URL('../gallery/styles/vals/cycling.json', import.meta.url);
    const output = join(dir, 'page_01.html');
    const stdout = execFileSync(process.execPath, [
        fileURLToPath(new URL('build_vals.js', import.meta.url)), '-', output, '--layout'
    ], { input: readFileSync(input), encoding: 'utf8', cwd: dir });
    assert.match(stdout, /bar rows=5 .*width=.*left=.*top=/);
    assert.match(stdout, /bar rows=8 /);
    const html = readFileSync(output, 'utf8');
    assert.equal(html, readFileSync(new URL('./cycling.html', input), 'utf8'));
    const doc = new JSDOM(html).window.document;
    assert.equal(doc.documentElement.lang, 'zh-CN');
    assert.equal(doc.querySelectorAll('.slide-header > h1:first-child').length, 5);
    assert.equal(doc.querySelector('script,link,img,header svg'), null);
    const slides = JSON.parse(readFileSync(input, 'utf8')).slides;
    for (const [i, page] of doc.querySelectorAll('.slide').entries()) {
        const headings = page.querySelectorAll('.panel-title');
        assert.equal(headings.length, 1);
        assert.equal(headings[0].textContent, slides[i].metric);
        assert.equal(doc.defaultView.getComputedStyle(headings[0]).fontWeight, '700');
        assert.match(page.querySelector('footer').textContent, /模拟数据/);
        for (const item of page.querySelectorAll('[fill^="url"]')) {
            assert.ok(page.querySelector(item.getAttribute('fill').slice(4, -1)));
        }
    }
});

test('lang switches only document language and built-in chart copy, not the supplied text', t => {
    const dir = mkdtempSync(join(tmpdir(), 'vals-lang-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const input = JSON.parse(readFileSync(new URL('../gallery/styles/vals/cycling.json', import.meta.url)));
    const output = join(dir, 'check.html');
    const build = lang => execFileSync(process.execPath, [
        fileURLToPath(new URL('build_vals.js', import.meta.url)), '-', output
    ], { input: JSON.stringify({ ...input, lang }), stdio: 'pipe' });
    build('en');
    const doc = new JSDOM(readFileSync(output, 'utf8')).window.document;
    assert.equal(doc.documentElement.lang, 'en');
    assert.equal(doc.querySelector('h1').textContent, input.slides[0].title);
    const labels = [...doc.querySelectorAll('.label')].map(e => e.textContent);
    for (const word of ['Peak', 'Low', 'High']) assert.ok(labels.includes(word));
    for (const word of ['最高值', '低', '高']) assert.ok(!labels.includes(word));
    assert.throws(() => build('invalid'), /lang/);
});
