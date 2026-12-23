#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { checkText, escapeHtml, renderChart } from './vals_charts.js';

const template = readFileSync(new URL('../references/styles/vals.html', import.meta.url), 'utf8');
const assembler = fileURLToPath(new URL('./build_presentation.js', import.meta.url));
const pad = n => String(n).padStart(2, '0');

// Report what was actually assembled, including the geometry of the first mark
// and the first editable data label. This also works when reading JSON on stdin.
function describeLayout(path, slides, limits) {
    const doc = new JSDOM(readFileSync(path, 'utf8')).window.document;
    doc.querySelectorAll('.slide').forEach((page, i) => {
        const { type, data } = slides[i];
        const mark = page.querySelector(type === 'line' ? 'svg circle' : 'svg rect');
        const attrs = type === 'line' ? ['cx', 'cy'] : ['x', 'y', 'width', 'height'];
        const geometry = attrs.map(key => `${key}=${mark.getAttribute(key)}`).join(' ');
        const label = page.querySelector('.label.value');
        console.log(`${page.id} ${type} rows=${data.length} maxScale=${limits[i]} ${geometry} ` +
            `label="${label.textContent}" left=${label.style.left} top=${label.style.top}`);
    });
}

function build([input, output, flag, ...extra]) {
    if (!input || !output?.endsWith('.html') || (flag && flag !== '--layout') || extra.length) {
        throw new Error('用法: node scripts/build_vals.js <输入.json 或 -> <输出.html> [--layout]');
    }
    if (input !== '-' && resolve(input) === resolve(output)) throw new Error('输入和输出不可为同一文件');
    const { title, slides, lang = 'zh-CN' } = JSON.parse(readFileSync(input === '-' ? 0 : input, 'utf8'));
    if (!['zh-CN', 'en'].includes(lang)) throw new Error('lang 必须为 zh-CN 或 en');
    checkText(title, 80, 'title');
    if (!Array.isArray(slides) || !slides.length || slides.length > 99) throw new Error('slides 需要 1–99 页');
    const dir = mkdtempSync(join(tmpdir(), 'vals-'));
    try {
        const limits = slides.map((slide, i) => {
            const page = pad(i + 1);
            try {
                const { title, subtitle, source } = slide;
                checkText(title, 25, 'title');
                checkText(subtitle, 51, 'subtitle');
                checkText(source, 61, 'source');
                const { chart, limit } = renderChart(slide, `vals-${page}`, lang);
                const fields = { lang, title, subtitle, source, page, total: pad(slides.length) };
                const html = template.replace(/{{(\w+)}}/g, (_, key) =>
                    key === 'chart' ? chart : escapeHtml(fields[key]));
                writeFileSync(join(dir, `page_${page}.html`), html);
                return limit;
            } catch (error) {
                throw new Error(`第 ${page} 页：${error.message}`);
            }
        });
        const assembled = join(dir, 'assembled.html');
        execFileSync(process.execPath, [assembler, '--in', dir, '--out', assembled,
            '--title', escapeHtml(title)], { stdio: ['ignore', 'ignore', 'inherit'] });
        // The shared assembler supplies its own Chinese root and centers the canvas.
        const html = readFileSync(assembled, 'utf8')
            .replace('<html lang="zh-CN">', `<html lang="${lang}">`)
            .replace('content="width=device-width, initial-scale=1.0"', 'content="width=1280"')
            .replace('align-items: center;', 'align-items: safe center;')
            .replace(/^[ \t]+$/gm, '');
        mkdirSync(dirname(output), { recursive: true });
        writeFileSync(output, html);
        if (flag) describeLayout(output, slides, limits);
        console.log(`已生成 ${slides.length} 页：${output}`);
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
}

try {
    build(process.argv.slice(2));
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
