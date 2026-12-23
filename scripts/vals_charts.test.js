import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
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

test('the style guide holds the complete page example and the dedicated builder is gone', () => {
    const spec = readFileSync(new URL('../references/styles/vals.md', import.meta.url), 'utf8');
    assert.match(spec, /KingHwaOldSong/);
    assert.match(spec, /KingHwa_OldSong/);
    assert.match(spec, /京華老宋体/);
    assert.match(spec, /京華老宋體/);
    assert.match(spec, /noto-serif-sc@5\.3\.2\/400\.css/);
    assert.match(spec, /charter-webfont@4\.1\.0\/fonts\/charter_regular\.woff2/);
    assert.match(spec, /不是京华老宋/);
    assert.match(spec, /\.knockout \{ background: var\(--bg-base\); \}/);
    assert.match(spec, /<div class="slide" id="slide-01">/);
    assert.match(spec, /renderChart/);
    assert.match(spec, /build_presentation\.js/);
    assert.match(spec, /"type": "bar"/);
    assert.match(spec, /优先用下表组件/);
    assert.match(spec, /手绘必须与 `vals_charts\.js` 同类型输出保持同一套几何/);
    assert.match(spec, /不要改走全局 CHART 画法/);
    assert.match(spec, /也不要把 gallery 成品当作生成参考/);
    assert.doesNotMatch(spec, /也可按全局 CHART 规范手绘/);
    assert.doesNotMatch(spec, /build_vals\.js|vals\.html|gallery\/styles\/vals|vals\.ai/);
    const example = spec.split('<!doctype html>')[1];
    assert.doesNotMatch(example, /<link|cdn\.jsdelivr\.net|@font-face/);
    assert.equal(existsSync(new URL('../references/styles/vals.html', import.meta.url)), false);
    assert.equal(existsSync(new URL('./build_vals.js', import.meta.url)), false);
});

test('existing cycling decks stay offline and keep unique SVG fills', () => {
    for (const name of ['cycling.html', 'cycling-en.html']) {
        const html = readFileSync(new URL(`../gallery/styles/vals/${name}`, import.meta.url), 'utf8');
        const doc = new JSDOM(html).window.document;
        assert.equal(doc.querySelectorAll('.slide').length, 5);
        assert.equal(doc.querySelector('script,link,img,header svg'), null);
        for (const page of doc.querySelectorAll('.slide')) {
            const headings = page.querySelectorAll('.panel-title');
            assert.equal(headings.length, 1);
            assert.equal(doc.defaultView.getComputedStyle(headings[0]).fontWeight, '700');
            for (const item of page.querySelectorAll('[fill^="url"]')) {
                assert.ok(page.querySelector(item.getAttribute('fill').slice(4, -1)));
            }
        }
    }
    const zh = new JSDOM(readFileSync(new URL('../gallery/styles/vals/cycling.html', import.meta.url), 'utf8')).window.document;
    const en = new JSDOM(readFileSync(new URL('../gallery/styles/vals/cycling-en.html', import.meta.url), 'utf8')).window.document;
    assert.equal(zh.documentElement.lang, 'zh-CN');
    assert.equal(en.documentElement.lang, 'en');
});

test('lang switches only built-in chart copy, not the supplied text', () => {
    const slide = {
        type: 'line',
        metric: 'Visits',
        data: [['Mon', 10], ['Tue', 20]]
    };
    const zh = JSDOM.fragment(renderChart(slide, 'vals-zh').chart);
    const en = JSDOM.fragment(renderChart(slide, 'vals-en', 'en').chart);
    const zhLabels = [...zh.querySelectorAll('.label')].map(e => e.textContent);
    const enLabels = [...en.querySelectorAll('.label')].map(e => e.textContent);
    assert.ok(zhLabels.includes('最高值'));
    assert.ok(enLabels.includes('Peak'));
    assert.ok(!enLabels.includes('最高值'));
    const heat = {
        type: 'heatmap',
        metric: 'Cost',
        columns: ['A'],
        data: [['row', 1]]
    };
    const enHeat = [...JSDOM.fragment(renderChart(heat, 'vals-heat', 'en').chart).querySelectorAll('.label')].map(e => e.textContent);
    for (const word of ['Low', 'High']) assert.ok(enHeat.includes(word));
    for (const word of ['低', '高']) assert.ok(!enHeat.includes(word));
});
