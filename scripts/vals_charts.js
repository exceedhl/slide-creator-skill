// Vals plots share a 1168 × 480 coordinate space with the editable HTML labels.
const width = 1168;
const round = n => Math.round(n * 10) / 10;
const color = name => `var(--${name})`;
const format = n => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

export function escapeHtml(value) {
    return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

// Leave one em per CJK character. Reject overfull labels instead of hiding text.
function units(text) {
    return Array.from(text).reduce((w, c) => w + (/[0-9a-z :.,%-]/.test(c) ? 0.65 : 1), 0);
}

export function checkText(text, max, field) {
    if (typeof text !== 'string' || !text.trim() || units(text) > max) {
        throw new Error(`${field} 不能为空或超过 ${max} 个全角字符宽度`);
    }
}

function scale(max) {
    const base = Math.max(0.01, 10 ** Math.floor(Math.log10((max || 1) / 5)));
    const step = [1, 2, 2.5, 5, 10].map(k => k * base)
        .find(n => n * 5 >= max && Math.abs(n * 100 - Math.round(n * 100)) < 1e-6);
    const count = Math.ceil((max || 1) / step - 1e-9);
    return { limit: Math.round(count * step * 100) / 100, ticks: Array.from({ length: count + 1 }, (_, i) => i * step) };
}

function pattern(id, ink, density) {
    const dots = Array.from({ length: density }, (_, i) => {
        const row = Math.floor(i / 2) * (density === 4 ? 2 : 1);
        return `M${i % 2 * 2 + row % 2} ${row}h1v1h-1Z`;
    });
    return `<pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse">
      <path shape-rendering="crispEdges" fill="${color(ink)}" d="${dots.join('')}"/>
    </pattern>`;
}

function validate({ type, metric, data, columns, series }) {
    const limits = { line: [2, 24], bar: [1, 12], dumbbell: [1, 12], heatmap: [1, 10] };
    if (typeof type !== 'string' || !Object.hasOwn(limits, type)) throw new Error(`未知图表类型：${type}`);
    checkText(metric, 20, 'metric');
    const [min, max] = limits[type];
    if (!Array.isArray(data) || data.length < min || data.length > max) {
        throw new Error(`${type} 需要 ${min}–${max} 行数据，请检查输入或拆页`);
    }
    if (type === 'heatmap') {
        if (!Array.isArray(columns) || !columns.length || columns.length > 16) {
            throw new Error('heatmap 需要 1–16 列 columns');
        }
        columns.forEach(c => checkText(c, 12, 'columns'));
    }
    if (type === 'dumbbell') {
        if (!Array.isArray(series) || series.length !== 2) throw new Error('dumbbell 需要两个系列名 series');
        series.forEach(s => checkText(s, 5, 'series'));
    }
    const size = type === 'heatmap' ? columns.length : type === 'dumbbell' ? 2 : 1;
    for (const row of data) {
        if (!Array.isArray(row) || row.length !== size + 1) throw new Error(`每行需要一个标签和 ${size} 个数值`);
        checkText(row[0], 14, '行标签');
        for (const v of row.slice(1)) {
            if (!Number.isFinite(v) || v < 0 || v > 999999 || Math.abs(Math.round(v * 100) - v * 100) > 1e-6) {
                throw new Error('数值须在 0–999999 之间，最多两位小数');
            }
        }
    }
}

export function renderChart(input, id, lang = 'zh-CN') {
    validate(input);
    const english = lang === 'en';
    if (!/^[a-z][\w-]*$/i.test(id)) throw new Error('图表 id 必须以字母开头且仅含字母、数字、连字符或下划线');
    const { type, metric, data, series, columns } = input;
    const n = data.length;
    const values = data.flatMap(row => row.slice(1));
    const max = Math.max(...values);
    const { limit, ticks } = scale(max);
    const rowWidth = Math.max(...data.map(([name]) => units(name)));
    const valueWidth = Math.max(...values.map(v => format(v).length));
    const svg = [], labels = [];
    const fill = name => `url(#${id}-${name})`;
    function rect(x, y, w, h, paint) {
        svg.push(`<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" fill="${paint}"/>`);
    }
    function dot(x, y, radius, ink, stroke) {
        svg.push(`<circle cx="${round(x)}" cy="${round(y)}" r="${radius}" fill="${color(ink)}" stroke="${color(stroke)}" stroke-width="2.5"/>`);
    }
    function rule(x, y, dx, dy, baseline = false) {
        svg.push(`<path d="M${round(x)} ${round(y)}l${round(dx)} ${round(dy)}" stroke="${color(baseline ? 'text-light' : 'teal')}" stroke-dasharray="${baseline ? '4 4' : '1 5'}"/>`);
    }
    function label(x, y, text, size, ink = 'text-main', align = 0, classes = '') {
        labels.push(`<span class="label${classes}" style="left:${round(x)}px;top:${round(y)}px;transform:translate(${-align * 100}%,-50%);font-size:${size}px;color:${color(ink)}">${escapeHtml(text)}</span>`);
    }
    function number(x, y, v, size, ink = 'primary', align = 0.5) {
        label(x, y, format(v), size, ink, align, type === 'heatmap' ? ' num value' : ' num value knockout');
    }
    function fit(slot, length, preferred) {
        const size = Math.min(preferred, Math.floor((slot - 8) / length));
        if (size < 14) throw new Error('标签过密，请缩短标签或拆页');
        return size;
    }
    label(0, 17, metric, 22, 'primary', 0, ' panel-title');
    const defs = [];
    function texture(name, ink, density) {
        defs.push(pattern(`${id}-${name}`, ink, density));
    }

    if (type === 'line') {
        texture('area', 'teal', 1);
        const left = Math.max(70, format(limit).length * 12 + 14);
        const slot = (width - left) / n;
        const font = fit(slot, Math.max(rowWidth, valueWidth * 0.65), 18);
        const base = 427;
        const y = v => round(base - 340 * v / limit);
        ticks.forEach(v => {
            rule(left, y(v), width - left, 0, v === 0);
            label(left - 16, y(v), format(v), 16, 'text-light', 1, ' num');
        });
        const points = data.map(([, v], i) => [round(left + slot * (i + 0.5)), y(v)]);
        const curve = 'M' + points.map(p => p.join(' ')).join('L');
        svg.push(`<path d="${curve}V${base}H${points[0][0]}Z" fill="${fill('area')}"/>`,
            `<path d="${curve}" fill="none" stroke="${color('primary')}" stroke-width="3"/>`);
        data.forEach(([name, v], i) => {
            const [x, cy] = points[i];
            const ink = v === max ? 'accent' : 'primary';
            // Interpolate the higher of the two segments at the label edge.
            // A constant offset lets steep slopes run right through the number.
            const halfWidth = format(v).length * font * 0.33 + 4;
            const high = Math.min(cy, points[i - 1]?.[1] ?? cy, points[i + 1]?.[1] ?? cy);
            const gap = Math.max(25, (cy - high) * halfWidth / slot + font * 0.6 + 6);
            rule(x, cy, 0, base - cy);
            if (gap > 36) rule(x, cy, 0, 14 - gap);
            dot(x, cy, v === max ? 8 : 6, ink, 'bg-base');
            number(x, cy - gap, v, font, ink);
            label(x, 460, name, font, 'text-light', 0.5);
        });
        dot(width - 110, 17, 6, 'accent', 'bg-base');
        label(width - 94, 17, english ? 'Peak' : '最高值', 18, 'accent');
    } else if (type === 'heatmap') {
        const tones = ['bg-surface', 'grid-line', 'teal', 'primary', 'accent'];
        texture('hot', 'rust', 4);
        const left = Math.max(118, rowWidth * 19 + 22);
        const dx = (width - left) / columns.length, dy = 389 / n;
        const font = fit(dx, Math.max(valueWidth * 0.65, ...columns.map(units)), 18);
        const legendX = width - (english ? 260 : 244);
        label(legendX - (english ? 44 : 36), 17, english ? 'Low' : '低', 16, 'text-light');
        tones.forEach((ink, j) => svg.push(`<path d="M${legendX + j * 41} 9h38v16h-38Z" fill="${color(ink)}"/>`));
        label(width, 17, english ? 'High' : '高', 16, 'text-light', 1);
        columns.forEach((c, j) => label(left + dx * (j + 0.5), 62, c, font, 'text-light', 0.5));
        data.forEach(([name, ...row], i) => {
            const top = 86 + i * dy;
            label(0, top + dy / 2, name, 19);
            row.forEach((v, j) => {
                const bin = max ? Math.min(4, Math.floor(5 * v / max)) : 0;
                const x = left + dx * j;
                rect(x + 2, top + 2, dx - 4, dy - 4, color(tones[bin]));
                if (bin === 4) rect(x + 2, top + 2, dx - 4, dy - 4, fill('hot'));
                number(x + dx / 2, top + dy / 2, v, font, bin < 2 ? 'text-main' : 'bg-base');
            });
        });
    } else {
        const paired = type === 'dumbbell';
        texture('ink', 'primary', paired ? 8 : 4);
        if (!paired) texture('focus', 'accent', 8);
        const step = 398 / n;
        const left = Math.max(138, rowWidth * 20 + 28);
        const right = width - (paired ? 236 : valueWidth * 14 + 30);
        const x = v => round(left + (right - left) * v / limit);
        const tickFont = fit((right - left) / (ticks.length - 1), format(limit).length * 0.65, 16);
        if (paired) {
            series.forEach((name, i) => {
                const end = width - (1 - i) * 108;
                const start = end - units(name) * 16 - 16;
                dot(start, 17, 6, i ? 'green' : 'bg-base', 'green');
                label(end, 17, name, 16, 'primary', 1);
            });
        }
        ticks.forEach(v => {
            rule(x(v), 78, 0, 397, v === 0);
            label(x(v), 58, format(v), tickFont, 'text-light', 0.5, ' num');
        });
        data.forEach(([name, a, b], i) => {
            const cy = 78 + (i + 0.5) * step;
            label(0, cy, name, 20);
            if (paired) {
                rect(x(Math.min(a, b)), cy - 6, Math.abs(x(a) - x(b)), 12, fill('ink'));
                dot(x(a), cy, Math.abs(x(a) - x(b)) < 15 ? 11 : 7, 'bg-base', 'green');
                dot(x(b), cy, 6, 'green', 'green');
                const font = fit(106, valueWidth * 0.65, 19);
                number(width - 108, cy, a, font, 'text-light', 1);
                number(width, cy, b, font, 'primary', 1);
            } else {
                const h = Math.min(54, step * 0.56);
                const ink = a === max ? 'accent' : 'primary';
                rect(left, cy - h / 2, x(a) - left, h, fill(a === max ? 'focus' : 'ink'));
                if (a > 0) rect(x(a) - 1, cy - h / 2, 2, h, color(ink));
                number(x(a) + 14, cy, a, 21, ink, 0);
            }
        });
    }
    const chart = `<svg viewBox="0 0 ${width} 480" aria-hidden="true">
<defs>${defs.join('\n')}</defs>
${svg.join('\n')}
</svg>\n${labels.join('\n')}`;
    return { chart, limit: type === 'heatmap' ? max : limit };
}
