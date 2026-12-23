# Style: Vals（点阵工程图）

用于复现实验、解释机制、比较指标。视觉语言是白纸、左对齐衬线标题和墨绿网点图解，不是网站导航或文章排版。生成时只复制本文的完整单页范例，不依赖外部图库或原图文件。

调用示例：「用 Vals 风格把这份实验记录做成中文幻灯片。每页解释一个发现，注明单位、样本范围和来源。」

## 1. 版式

- 白纸上只讲一个发现。中文主标题用京华老宋常规，从内容区左边缘起排，下一行灰绿副题交代读图方法。两行与主图左边缘对齐，默认不在标题前放图标，也不为图标留空。本机字体名按 `KingHwaOldSong`、`KingHwa_OldSong`、`京華老宋体`、`京華老宋體` 依次匹配。不随幻灯片分发字体文件，也不默认拉取京华作者原件。
- 英文标题用常规字重衬线体，不用粗体替代。优先本机已安装的 Martina Plantijn Regular（主标题）、Söhne Buch / Halbfett（正文 / 分图标题）和 Berkeley Mono（读数）；这些商业字体不外链。没有这些字库时按主文档的字体规则回退。不提取、不内嵌、不分发这些字体文件。
- 分图标题（如「按层号排列」）与图表的 `metric` 用 `.panel-title` 中文粗黑体，通常为 21–24px。读图说明另起一行左对齐，用常规字重的 16–18px 灰绿字。图例、单位标注和脚注不要跟着整块加粗。
- 像素图标可选，仅用于正文或图解中的局部强调，例如标出曲线首次越过基准的位置。已有标注能说清时直接省略，不作每页重复的装饰。
- 1280×720 画布上，主图占约 65–75% 的**页高**。整幅图共享标尺、留白和基线。对照时可分成两幅等高子图，用空隙或一条细线隔开。图文页把说明放在主图旁。
- 图上直接标出关键值，等宽数字按小数点或末位对齐。

## 2. 主题样式模板

与主文档的三段式骨架合用。字体按主文档的本地优先规则；手写内联 SVG，无需生图。标题、坐标、图注、数值均为 HTML。下方 CSS 是单页完整样式，生成新页时整段写入该页 `<style>`。

```css
:root {
  --bg-base: #FFFFFF;
  --bg-surface: #EFF3F0;
  --text-main: #172F27;
  --text-light: #556357;
  --primary: #164B39;
  --green: #297254;
  --teal: #42827F;
  --accent: #B24520;
  --rust: #8E361E;
  --grid-line: #CAD8D2;
  /* 仅供逐格热力色阶、暖色网点与深色纸带的读数使用 */
  --peach: #F4D9BF;
  --amber: #EFB080;
  --copper: #DE8758;
  --font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
  --serif: "KingHwaOldSong", "KingHwa_OldSong", "京華老宋体", "京華老宋體", "Noto Serif SC", "Songti SC", SimSun, "Noto Serif CJK SC", serif;
  --mono: Menlo, Consolas, "Liberation Mono", monospace;
}
@page { size: 1280px 720px; margin: 0; }
body { margin: 0; }
.slide, .slide * { box-sizing: border-box; }
.slide {
  width: 1280px; height: 720px; position: relative; overflow: hidden;
  display: flex; flex-direction: column; padding: 40px 56px 28px; gap: 24px;
  font-family: var(--font-family); color: var(--text-main); background: var(--bg-base);
  box-shadow: none; print-color-adjust: exact;
}
.slide-header { flex: none; height: 88px; text-align: left; }
h1 { margin: 0; font: 400 42px/1.22 var(--serif); }
.slide-header p { margin: 8px 0 0; color: var(--text-light); font-size: 21px; line-height: 1.35; }
.slide-main { flex: 1; min-height: 0; position: relative; }
.slide-main svg { display: block; width: 100%; height: 100%; }
.label { position: absolute; white-space: nowrap; line-height: 1.2; }
.panel-title {
  font-family: "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif;
  font-weight: 700;
}
.slide:lang(en) {
  --serif: "Martina Plantijn", Charter, Georgia, "Times New Roman", serif;
  --font-family: "Söhne", "Helvetica Neue", Arial, sans-serif;
  --mono: "Berkeley Mono", Menlo, Consolas, "Liberation Mono", monospace;
}
.slide:lang(en) h1 { font-weight: 400; }
.slide:lang(en) .panel-title { font-family: "Söhne Halbfett", var(--font-family); font-synthesis: none; }
.knockout { background: var(--bg-base); }
.num { font-family: var(--mono); font-variant-numeric: tabular-nums; }
.slide-footer {
  flex: none; height: 36px; display: flex; justify-content: space-between;
  border-top: 1px dotted var(--teal); padding-top: 12px;
  color: var(--text-light); font-size: 16px; line-height: 22px;
}
```

手绘分图时，标题和说明是两个独立标签，主图从下方留足间距后开始：

```html
<span class="label panel-title" style="left:58px;top:0;font-size:23px">按层号排列</span>
<span class="label" style="left:58px;top:31px;font-size:16px;color:var(--text-light)">每格一层，从左到右</span>
```

## 3. 签名图形

用墨绿表达主序列，青灰表示辅助样本，锈橙只指出阈值、例外或同一组高代价数据。网点疏密要有含义，不能把它当作整页纹理。以下是每 4×4 单元覆盖 1、4、8 个像素的网版；每个 SVG 都要给 `id` 和 `url(#…)` 换上匹配的唯一前缀，组装脚本只隔离 CSS 选择器。

```html
<svg width="360" height="120" viewBox="0 0 360 120" aria-hidden="true">
  <defs>
    <pattern id="v01-light" width="4" height="4" patternUnits="userSpaceOnUse">
      <path fill="var(--teal)" shape-rendering="crispEdges" d="M0 0h1v1H0z"/>
    </pattern>
    <pattern id="v01-mid" width="4" height="4" patternUnits="userSpaceOnUse">
      <path fill="var(--primary)" shape-rendering="crispEdges" d="M0 0h1v1H0zM2 0h1v1H2zM0 2h1v1H0zM2 2h1v1H2z"/>
    </pattern>
    <pattern id="v01-dark" width="4" height="4" patternUnits="userSpaceOnUse">
      <path stroke="var(--primary)" shape-rendering="crispEdges" stroke-dasharray="1 1"
            d="M0 .5h4M1 1.5h3M0 2.5h4M1 3.5h3"/>
    </pattern>
  </defs>
  <path d="M0 32H360M0 64H360" stroke="var(--grid-line)" stroke-dasharray="1 5"/>
  <path d="M0 100H360" stroke="var(--text-light)" stroke-dasharray="4 4"/>
  <rect x="16" y="72" width="96" height="28" fill="url(#v01-light)"/>
  <rect x="132" y="48" width="96" height="52" fill="url(#v01-mid)"/>
  <rect x="248" y="12" width="96" height="88" fill="url(#v01-dark)"/>
</svg>
```

## 4. 按问题选主图

| 要回答的问题 | 画法 |
| --- | --- |
| 里面有什么？ | 平行投影拆解图。拉开薄片，虚线投影到原位，局部放大，尺寸线写清方向与单位。 |
| 何时越过基准？ | 用阶梯线画历史最优值，淡点保留各次观测。网格 `1 5`，比较基线 `4 4`，交点就地标数。 |
| 分布有多集中？ | 左图一格一个对象，右图按数量编码面积。两图用同一强调色定位同一个对象。 |
| 内部依次发生什么？ | 一条墨绿纸带，一步一方点。明确纵向编码含义，右端留给结果，下面并列简短对照。 |
| 哪些字符最难预测？ | 等宽字符逐格着色，低代价浅绿，高代价按锈橙分级。两组使用同一色标，逐行写总值。 |
| 各任务改进多少？ | 同轴哑铃图，起点空心、终点实心、中间网点连接。题数、终值分列，口径不同的任务单独注释。 |

## 5. 标准参考页

生成新页时复制下方完整单页。把 `<html lang="zh-CN">` 换成 `zh-CN` 或 `en`；英文页给 `.slide` 加上 `lang="en"`。标题和副题直接起排，默认不放标题图标。主图占 1168×480，SVG 几何与 HTML 标注共用主图区原点。正文以外不需要图标、图像资产或运行时脚本。

字体按下面的本地优先写法。默认参考页不插入远程字体。只有本机未命中京华老宋、并且允许联网时，才加入 Noto Serif SC 的分片 CSS；它不是京华老宋。本地已经命中时不要加载这段远程 CSS。离线或加载失败时继续用宋体-简、SimSun 或 Noto Serif CJK SC。英文页缺少点名字体且允许联网时，再加入下方 Charter 回退：先匹配本机 Charter，再按需取已授权的 Regular 文件，最后回退 Georgia、Times New Roman。正文和读数继续回退 Helvetica Neue 与 Menlo。图上中文粗黑体不变。通用组装脚本会把文档语言写成 `zh-CN`；英文 deck 组装后把根节点改回 `en`。

中文在线回退，仅在本地未命中时插入：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/noto-serif-sc@5.3.2/400.css">
```

英文在线回退，仅在本地未命中 Charter 时插入，并把英文 `--serif` 写成 `"Martina Plantijn", "Charter Fallback", Charter, Georgia, "Times New Roman", serif`：

```css
@font-face {
  font-family: "Charter Fallback";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: local("Charter"), local("Charter Roman"),
       url("https://cdn.jsdelivr.net/npm/charter-webfont@4.1.0/fonts/charter_regular.woff2") format("woff2");
}
```

Noto Serif SC 使用 SIL Open Font License 1.1。Charter 在线文件来自 `charter-webfont@4.1.0`，MIT License，并允许跨域读取。

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>周六到馆人次最高</title>
  <style>
    :root {
      --bg-base: #FFFFFF;
      --bg-surface: #EFF3F0;
      --text-main: #172F27;
      --text-light: #556357;
      --primary: #164B39;
      --green: #297254;
      --teal: #42827F;
      --accent: #B24520;
      --rust: #8E361E;
      --grid-line: #CAD8D2;
      --peach: #F4D9BF;
      --amber: #EFB080;
      --copper: #DE8758;
      --font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
      --serif: "KingHwaOldSong", "KingHwa_OldSong", "京華老宋体", "京華老宋體", "Noto Serif SC", "Songti SC", SimSun, "Noto Serif CJK SC", serif;
      --mono: Menlo, Consolas, "Liberation Mono", monospace;
    }
    @page { size: 1280px 720px; margin: 0; }
    body { margin: 0; }
    .slide, .slide * { box-sizing: border-box; }
    .slide {
      width: 1280px; height: 720px; position: relative; overflow: hidden;
      display: flex; flex-direction: column; padding: 40px 56px 28px; gap: 24px;
      font-family: var(--font-family); color: var(--text-main); background: var(--bg-base);
      box-shadow: none; print-color-adjust: exact;
    }
    .slide-header { flex: none; height: 88px; text-align: left; }
    h1 { margin: 0; font: 400 42px/1.22 var(--serif); }
    .slide-header p { margin: 8px 0 0; color: var(--text-light); font-size: 21px; line-height: 1.35; }
    .slide-main { flex: 1; min-height: 0; position: relative; }
    .slide-main svg { display: block; width: 100%; height: 100%; }
    .label { position: absolute; white-space: nowrap; line-height: 1.2; }
    .panel-title {
      font-family: "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif;
      font-weight: 700;
    }
    .slide:lang(en) {
      --serif: "Martina Plantijn", Charter, Georgia, "Times New Roman", serif;
      --font-family: "Söhne", "Helvetica Neue", Arial, sans-serif;
      --mono: "Berkeley Mono", Menlo, Consolas, "Liberation Mono", monospace;
    }
    .slide:lang(en) h1 { font-weight: 400; }
    .slide:lang(en) .panel-title { font-family: "Söhne Halbfett", var(--font-family); font-synthesis: none; }
    .knockout { background: var(--bg-base); }
    .num { font-family: var(--mono); font-variant-numeric: tabular-nums; }
    .slide-footer {
      flex: none; height: 36px; display: flex; justify-content: space-between;
      border-top: 1px dotted var(--teal); padding-top: 12px;
      color: var(--text-light); font-size: 16px; line-height: 22px;
    }
  </style>
</head>
<body>
  <div class="slide" id="slide-01">
    <header class="slide-header">
      <h1>周六到馆人次最高</h1>
      <p>按自然日统计进馆人次，不含续借与线上访问。</p>
    </header>
    <main class="slide-main">
      <svg viewBox="0 0 1168 480" aria-hidden="true">
        <defs>
          <pattern id="vals-01-ink" width="4" height="4" patternUnits="userSpaceOnUse">
            <path fill="var(--primary)" shape-rendering="crispEdges" d="M0 0h1v1H0zM2 0h1v1H2zM0 2h1v1H0zM2 2h1v1H2z"/>
          </pattern>
          <pattern id="vals-01-focus" width="4" height="4" patternUnits="userSpaceOnUse">
            <path fill="var(--accent)" shape-rendering="crispEdges" d="M0 0h1v1H0zM2 0h1v1H2zM1 1h1v1H1zM0 2h1v1H0zM2 2h1v1H2zM1 3h1v1H1z"/>
          </pattern>
        </defs>
        <path d="M210 78V475" stroke="var(--text-light)" stroke-dasharray="4 4"/>
        <rect x="210" y="168" width="420" height="36" fill="url(#vals-01-ink)"/>
        <rect x="210" y="268" width="612" height="36" fill="url(#vals-01-focus)"/>
        <rect x="821" y="268" width="2" height="36" fill="var(--accent)"/>
      </svg>
      <span class="label panel-title" style="left:0;top:17px;transform:translate(0,-50%);font-size:22px;color:var(--primary)">到馆人次（人）</span>
      <span class="label" style="left:0;top:186px;transform:translate(0,-50%);font-size:20px;color:var(--text-main)">周五</span>
      <span class="label" style="left:0;top:286px;transform:translate(0,-50%);font-size:20px;color:var(--text-main)">周六</span>
      <span class="label num value knockout" style="left:644px;top:186px;transform:translate(0,-50%);font-size:21px;color:var(--primary)">1,760</span>
      <span class="label num value knockout" style="left:836px;top:286px;transform:translate(0,-50%);font-size:21px;color:var(--accent)">2,480</span>
    </main>
    <footer class="slide-footer">
      <span>模拟数据 · 一座城市图书馆的一周进馆记录。</span>
      <span class="num">01 / 01</span>
    </footer>
  </div>
</body>
</html>
```

## 6. 换数据生成图表

用户指定 Vals 且有结构化数据时，折线、横条、哑铃和热力图优先用下表组件 `scripts/vals_charts.js` 生成，不要改走全局 CHART 画法，也不要把 gallery 成品当作生成参考。只有组件无法表达的定制图解才手绘内联 SVG，例如双系列对照、非零起点的温度轴、图旁说明卡，以及第 4 节的拆解图和纸带。手绘必须与 `vals_charts.js` 同类型输出保持同一套几何：折线用每 4×4 一格一点的疏点面积，并从各点落到基线画 `1 5` 垂线；横条高度取 `min(54, 行距×0.56)`，末端加 2px 实色帽，并画出与组件相同的刻度；哑铃连接为高 12 的密点条，起点空心、终点实心；热力最高档叠加锈橙网点。先检查单位、样本范围和结论；没有数据时不要编造数值。每页按第 5 节范例写成独立 HTML，把图表放进 `.slide-main`，再走通用组装流程。

选用组件时，在技能根目录用 Node.js 从 [vals_charts.js](../../scripts/vals_charts.js) 导入 `renderChart`。每次调用传入本套幻灯片内唯一的字母开头 ID。第三个参数默认 `zh-CN`；传入 `'en'` 时折线峰值图例改为 `Peak`，热力图色标改为 `Low` / `High`。标题、说明、项目名和来源仍按输入原样呈现。

最小输入样例：

```json
{
  "type": "bar",
  "metric": "人数（人）",
  "data": [["骑行", 45], ["公交", 35], ["步行", 20]]
}
```

```js
import { renderChart } from './scripts/vals_charts.js';

const slide = {
  type: 'bar',
  metric: '人数（人）',
  data: [['骑行', 45], ['公交', 35], ['步行', 20]]
};
const { chart } = renderChart(slide, 'vals-01');
```

把返回的 `chart` 原样写入该页 `.slide-main`。换数据后重新生成图表并组装；浏览器不会去读取 JSON。

组装与自检：

```bash
node scripts/build_presentation.js --in scratch/library --out scratch/library.html --title "城市图书馆的一周"
node scripts/simple_layout_inspector.js scratch/library.html
```

选用组件时，每页必填标题、副题、指标（含单位）、来源、图型和数据。数值范围 0–999999，最多两位小数；缺失、负数、列数不符或标签过密会报错，按提示缩短文案或拆页。输入文字按纯文本处理，换数后要同步核对结论、单位和口径。

| `type` | 数据格式及上限 | 自动布局 |
| --- | --- | --- |
| `line` | 2–24 行 `[等间隔时点, 数值]` | 横向等距，纵轴从零起，最高值锈橙；按邻段斜率避让数值标签 |
| `bar` | 1–12 行 `[类别, 数值]` | 依据行数和标签长度调整条高、边距及条末读数，突出最大值 |
| `dumbbell` | 1–12 行 `[类别, A, B]`，另填 `series: ["公交", "骑行"]` | 共用刻度，分别画空心、实心点，右侧分列读数；相同值用同心点 |
| `heatmap` | 1–10 行 `[行名, 数值1, 数值2, …]`，另填 `columns` 数组（1–16 项） | 根据行列数计算格宽、格高和文字中心；从零到全图最大值等分五档 |

## 7. 自检

中文主标题应能命中京华老宋常规（`KingHwaOldSong`、`KingHwa_OldSong`、`京華老宋体` 或 `京華老宋體`）。若实际渲染成 Noto Serif SC，只说明在线回退生效，不能把它当成京华老宋。分图标题命中粗字面，例如 Noto Sans CJK SC Bold 或苹方 Semibold，说明仍为 Regular。

图形与图注在 1280×720 下对齐；打印时仍能靠点密度、形状和数值辨别差异。标准折线、横条、哑铃和热力图优先核对是否由 `vals_charts.js` 生成；手绘同类型图要核对疏点填充、落线、条高与端帽、刻度、哑铃条高和热力网点是否与组件一致。检查每个 SVG 引用在合并后仍命中本图。禁用渐变、阴影、圆角卡片、整页网格、重复眉标和品牌水印；不要把参考图直接贴成背景。
