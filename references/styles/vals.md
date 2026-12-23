# Style: Vals（点阵工程图）

用于复现实验、解释机制、比较指标。参考 Vals AI《[A Language Model Built by Hand](https://www.vals.ai/research/hand-built-language-model)》的**配图**，不是网站导航或文章排版。离线示例：[原文六页图解](../../gallery/styles/vals/index.html) · [城市骑行与通勤（模拟数据）](../../gallery/styles/vals/cycling.html)。

调用示例：「用 Vals 风格把这份实验记录做成中文幻灯片。每页解释一个发现，注明单位、样本范围和来源。」

## 1. 版式

- 白纸上只讲一个发现。中文主标题用京华老宋常规，从内容区左边缘起排，下一行灰绿副题交代读图方法。两行与主图左边缘对齐，默认不在标题前放图标，也不为图标留空。只调用本机已安装的京华老宋，不随幻灯片分发字体文件。
- 英文标题沿用[原图](https://www.vals.ai/blogs/2026-12-13-hand-built-language-model/layers.69188e8f.svg)的常规字重衬线体，不用粗体替代。原图分别使用 Martina Plantijn Regular（主标题）、Söhne Buch / Halbfett（正文 / 分图标题）和 Berkeley Mono（读数）。只调用本机可用字库，不提取或内嵌原图字体。
- 分图标题（如「按层号排列」）与图表的 `metric` 用 `.panel-title` 中文粗黑体，通常为 21–24px。读图说明另起一行左对齐，用常规字重的 16–18px 灰绿字。图例、单位标注和脚注不要跟着整块加粗。
- 像素图标可选，仅用于正文或图解中的局部强调，例如标出曲线首次越过基准的位置。已有标注能说清时直接省略，不作每页重复的装饰。
- 1280×720 画布上，主图占约 65–75% 的**页高**。整幅图共享标尺、留白和基线。对照时可分成两幅等高子图，用空隙或一条细线隔开。
- 图上直接标出关键值，等宽数字按小数点或末位对齐。脚注写数据来源、样本量、单位、估算或例外口径。不能精确复原的数据标明示意；缺数据就画机制，不编造曲线。

## 2. 主题样式模板

与主文档的三段式骨架合用。用本地字体和手写内联 SVG，无需字体 CDN 或生图；标题、坐标、图注、数值均为 HTML。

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
  --grid-line: #CAD8D2;
  /* 仅供逐格热力色阶、暖色网点与深色纸带的读数使用 */
  --peach: #F4D9BF;
  --amber: #EFB080;
  --copper: #DE8758;
  --rust: #8E361E;
  --font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
  --serif: "KingHwa_OldSong", "京華老宋体", "Songti SC", SimSun, "Noto Serif CJK SC", serif;
  --mono: Menlo, Consolas, "Liberation Mono", monospace;
}
.slide { padding: 40px 56px 28px; gap: 24px; box-shadow: none; }
.slide-header { text-align: left; }
h1 { margin: 0; font: 400 42px/1.22 var(--serif); }
.slide-header p { margin: 8px 0 0; color: var(--text-light); font-size: 21px; }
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
.num { font-family: var(--mono); font-variant-numeric: tabular-nums; }
.slide-footer { display: flex; justify-content: space-between; padding-top: 12px;
  border-top: 1px dotted var(--teal); font-size: 16px; color: var(--text-light); }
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

生成新页时使用[完整模板](vals.html)中的 1280×720 画布、字体和 CSS。下方是它的正文结构。标题和副题直接起排；主图占 1168×480，SVG 几何与 HTML 标注共用主图区原点。正文以外不需要图标、图像资产或运行时脚本。

手工套用时把 `<html lang="{{lang}}">` 中的占位符替换为 `zh-CN` 或 `en`，合并后也应保留正确的文档语言。英文页缺少原字体时优先用 Charter Roman、Helvetica Neue（常规 / 粗体）和 Menlo。中文主标题默认京华老宋常规，本机未安装时回退宋体-简、SimSun 或 Noto Serif CJK SC；图上中文粗黑体不变。

```html
<div class="slide" id="slide-{{page}}">
  <header class="slide-header">
    <h1>{{title}}</h1>
    <p>{{subtitle}}</p>
  </header>
  <main class="slide-main">{{chart}}</main>
  <footer class="slide-footer">
    <span>{{source}}</span>
    <span class="num">{{page}} / {{total}}</span>
  </footer>
</div>
```

## 6. 换数据生成图表

用户指定 Vals 且有结构化数据时，优先用下表的组件。先检查单位、样本范围和结论；没有数据时不要编造数值。拆解图、纸带等定制图解可按第 4 节手绘，替换模板中的 `{{chart}}`，填好其余文本和页码后走通用组装流程。

在技能根目录运行，输入为 UTF-8 JSON。可以先复制[骑行示例数据](../../gallery/styles/vals/cycling.json)修改，命令会生成独立单页并调用通用组装脚本。只需交付产出的 HTML；换数据后重新运行命令，浏览器不会去读取 JSON。

在 JSON 顶层与 `slides` 同级设置 `"lang": "en"` 即可启用英文排版。该字段默认 `zh-CN`；英文会将折线峰值图例改为 `Peak`，热力图色标改为 `Low` / `High`。标题、说明、项目名和来源仍按输入原样呈现，需自行提供译文。独立调用图表时传入第三个参数：`renderChart(slide, 'vals-01', 'en')`。

```bash
node scripts/build_vals.js gallery/styles/vals/cycling.json scratch/cycling.html --layout
node scripts/simple_layout_inspector.js scratch/cycling.html
```

最小输入（保存为 `scratch/commute.json` 后替换上述输入路径）：

```json
{
  "title": "通勤方式",
  "slides": [{
    "title": "骑行是最常选的通勤方式",
    "subtitle": "按受访者最常用的一种方式统计。",
    "source": "模拟数据 · 100 人，单选。",
    "metric": "人数（人）",
    "type": "bar",
    "data": [["骑行", 45], ["公交", 35], ["步行", 20]]
  }]
}
```

每页必填标题、副题、指标（含单位）、来源、图型和数据。`slides` 按页序排列，`data` 保留输入顺序。数值范围 0–999999，最多两位小数；缺失、负数、列数不符或标签过密会报错，按提示缩短文案或拆页。输入文字按纯文本处理，换数后要同步核对结论、单位和口径。

| `type` | 数据格式及上限 | 自动布局 |
| --- | --- | --- |
| `line` | 2–24 行 `[等间隔时点, 数值]` | 横向等距，纵轴从零起，最高值锈橙；按邻段斜率避让数值标签 |
| `bar` | 1–12 行 `[类别, 数值]` | 依据行数和标签长度调整条高、边距及条末读数，突出最大值 |
| `dumbbell` | 1–12 行 `[类别, A, B]`，另填 `series: ["公交", "骑行"]` | 共用刻度，分别画空心、实心点，右侧分列读数；相同值用同心点 |
| `heatmap` | 1–10 行 `[行名, 数值1, 数值2, …]`，另填 `columns` 数组（1–16 项） | 根据行列数计算格宽、格高和文字中心；从零到全图最大值等分五档 |

`--layout` 可选，输出每页数据行数、标尺上限及首个图形和数值标签的坐标（主图区像素）。输入路径用 `-` 可从标准输入读取 JSON。若单独复用图表，在 Node.js 中从 [vals_charts.js](../../scripts/vals_charts.js) 导入 `renderChart`，调用 `renderChart(slide, 'vals-01').chart` 获取内联 SVG 与 HTML 标签。每次调用必须传入本套幻灯片内唯一的字母开头 ID，使用模板的 CSS 和主图尺寸。

## 7. 自检

在浏览器的「实际渲染字体」（Rendered Fonts）中检查中文主标题是否命中京华老宋常规（KingHwa_OldSong / 京華老宋体），分图标题是否命中粗字面，例如 Noto Sans CJK SC Bold 或苹方 Semibold，说明仍为 Regular。仅检查 CSS 的 `font-weight` 无法发现字体回退。

图形与图注在 1280×720 下对齐；打印时仍能靠点密度、形状和数值辨别差异。检查每个 SVG 引用在合并后仍命中本图。禁用渐变、阴影、圆角卡片、整页网格、重复眉标和品牌水印；不要把参考图直接贴成背景。
