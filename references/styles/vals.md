# Style: Vals（点阵工程图）

用于复现实验、解释机制、比较指标。视觉语言是白纸、左对齐衬线标题和墨绿网点图解，不是网站导航或文章排版。生成时只复制本文的完整单页范例，不依赖外部图库或原图文件。交付页是静态 HTML、CSS 与内联 SVG：坐标、颜色和数字在写出时已经算好，打开页面不跑脚本、不读外部数据。

调用示例：「用 Vals 风格把这份实验记录做成中文幻灯片。每页解释一个发现，注明单位、样本范围和来源。」

## 1. 风格定位与视觉哲学

- 白纸上只讲一个发现。中文主标题用京华老宋常规，从内容区左边缘起排，下一行灰绿副题交代读图方法。两行与主图左边缘对齐，默认不在标题前放图标，也不为图标留空。本机字体名按 `KingHwaOldSong`、`KingHwa_OldSong`、`京華老宋体`、`京華老宋體` 依次匹配。不随幻灯片分发字体文件，也不默认拉取京华作者原件。
- 英文标题用常规字重衬线体，不用粗体替代。优先本机已安装的 Martina Plantijn Regular（主标题）、Söhne Buch / Halbfett（正文 / 分图标题）和 Berkeley Mono（读数）；这些商业字体不外链。没有这些字库时按主文档的字体规则回退。不提取、不内嵌、不分发这些字体文件。
- 分图标题（如「按层号排列」）与图表的 `metric` 用 `.panel-title` 中文粗黑体，通常为 21–24px。读图说明另起一行左对齐，用常规字重的 16–18px 灰绿字。图例、单位标注和脚注不要跟着整块加粗。
- 像素图标可选，仅用于正文或图解中的局部强调，例如标出曲线首次越过基准的位置。已有标注能说清时直接省略，不作每页重复的装饰。
- 1280×720 画布上，主图占约 65–75% 的**页高**。整幅图共享标尺、留白和基线。对照时可分成两幅等高子图，用空隙或一条细线隔开。图文页把说明放在主图旁。
- 图上直接标出关键值，等宽数字按小数点或末位对齐。标签不得互相重叠，不得越出 1280×720，不得压住页眉或页脚。

## 2. 色彩与字阶系统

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

## 3. 版式偏好与空间节奏（按问题选主图）

> 本风格坚持单页纯白画布 + 大幅工程图解（主图占 65–75% 页高），不套用 [references/layouts.md](../layouts.md) 中的深色分栏半出血或 Bento 卡片；按要回答的科学/工程问题直接选主图：

| 要回答的问题 | 画法 |
| --- | --- |
| 里面有什么？ | 平行投影拆解图。拉开薄片，虚线投影到原位，局部放大，尺寸线写清方向与单位。 |
| 何时达到最高？ | 等间隔时点折线。从零起算，疏点面积，各点落线，最高点锈橙，逐点标数。画法见第 7 节。 |
| 哪一类最大？ | 横条。一类一行，保持题目顺序，条高取上限，最大值强调网点并加实色帽。画法见第 7 节。 |
| 何时越过基准？ | 用阶梯线画历史最优值，淡点保留各次观测。网格 `1 5`，比较基线 `4 4`，交点就地标数。 |
| 分布有多集中？ | 左图一格一个对象，右图按数量编码面积。两图用同一强调色定位同一个对象。 |
| 内部依次发生什么？ | 一条墨绿纸带，一步一方点。明确纵向编码含义，右端留给结果，下面并列简短对照。 |
| 哪些格子代价最高？ | 行列热力。全图共用一把色标，最高档叠加锈橙网点，逐行写合计。画法见第 7 节。 |
| 哪些字符最难预测？ | 等宽字符逐格着色，低代价浅绿，高代价按锈橙分级。两组使用同一色标，逐行写总值。 |
| 同一对象前后差多少？ | 同轴哑铃图，起点空心、终点实心、中间密点连接。右侧分列两端读数，口径不同的任务单独注释。画法见第 7 节。 |

## 4. 标志性组件与视觉工艺（点阵签名图形）

用墨绿表达主序列，青灰表示辅助样本，锈橙只指出阈值、例外、最高值或同一组高代价数据。网点疏密要有含义，不能把它当作整页纹理。打印或去色后，仍须能靠点密度、形状和数值辨别差异。

所有填充网点都建立在边长为 4 的正方形单元上。点本身是边长为 1 的小方块，边缘保持锐利，不要抗锯齿成灰边。

- 疏点：每个 4×4 单元只在左上角放 1 个点，用青灰。折线与基线之间的面积用这一档。
- 中点：每个单元放 4 个点，位置是左上、右上偏两格、左下偏两格、右下，用主墨绿。横条的常规填充用这一档。
- 密点：隔行错位铺点，覆盖接近一半，用主墨绿。哑铃中间的连接条用这一档。
- 强调填充：在中点四个位置之外，再于单元中心和底边中点加两点，颜色改用强调锈橙。最大值横条用这一档，并在条的末端再加一条宽 2 的实心锈橙色帽。

线型只有三种：网格线用网格线色、实部 1 虚部 5；比较基线或零线用次文字色、实部 4 虚部 4；页脚分隔用青灰点线。从数据点落到基线的垂线，使用与网格线相同的 `1 5` 虚线，颜色可用主墨绿或次文字，同一页保持一致。

每个 SVG 都要给 `id` 和 `url(#…)` 换上匹配的唯一前缀。同一幅图里的图案名互不重复，填充只引用本图自己的名字；四页合订后各页名字仍不得互相撞车。组装脚本只隔离 CSS 选择器。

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
    <pattern id="v01-focus" width="4" height="4" patternUnits="userSpaceOnUse">
      <path fill="var(--accent)" shape-rendering="crispEdges" d="M0 0h1v1H0zM2 0h1v1H2zM1 1h1v1H1zM0 2h1v1H0zM2 2h1v1H2zM1 3h1v1H1z"/>
    </pattern>
  </defs>
  <path d="M0 32H360M0 64H360" stroke="var(--grid-line)" stroke-dasharray="1 5"/>
  <path d="M0 100H360" stroke="var(--text-light)" stroke-dasharray="4 4"/>
  <rect x="16" y="72" width="72" height="28" fill="url(#v01-light)"/>
  <rect x="104" y="48" width="72" height="52" fill="url(#v01-mid)"/>
  <rect x="192" y="12" width="72" height="88" fill="url(#v01-dark)"/>
  <rect x="280" y="28" width="64" height="72" fill="url(#v01-focus)"/>
</svg>
```

## 5. 严格禁忌
- ❌ 禁止外链或分发未授权商业字体，禁止把中文主标题强行加粗替代京华老宋常规字重。
- ❌ 禁止把点阵网点当作无意义的整页背景纹理，禁止跨页复用相同的 SVG `pattern id` 导致合订后撞车。
- ❌ 禁止依赖运行时脚本或外部数据文件，禁止标签越界、重叠或压住页眉页脚。

## 6. 标准参考页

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

## 7. 专属工艺与自检：手绘折线、横条、哑铃与热力

用户指定 Vals 且有结构化数据时，折线、横条、哑铃和热力图按本节画成静态 HTML、CSS 与内联 SVG，不要改走全局 CHART 画法，也不要把 gallery 成品当作生成参考。双系列对照、非零起点的温度轴、图旁说明卡，以及第 3 节的拆解图和纸带，同样手绘内联 SVG。先检查单位、样本范围和结论；没有数据时不要编造数值，不得改数、补数或改单位。每页按第 6 节范例写成独立 HTML，把图表放进 `.slide-main`，再走通用组装流程。页面中不得出现脚本、外部图表库，也不得引用其他文件夹中的样式或图片。

标题、类别、读数用页面文字叠在主图区；几何与网点用矢量图。叠在主图上的文字用绝对定位，不换行。需要压住网格或点线时，给读数一块纸白衬底。分图指标含单位，写进分图标题或指标名。刻度取整齐数字，通常 4 至 6 档；刻度数字用等宽字形，字号约 14 至 16，颜色为次文字色。类别名称用主文字色，字号约 18 至 20。关键值标在图形末端或点的旁边，字号约 18 至 21；主序列用主墨绿，最高值或例外用强调锈橙。能从零起算的量一律从零开始。同一页若有两列读数，两列各自右对齐或按小数点对齐，列与列之间留稳定空隙。

标签过密时先缩短文案、略缩小字号，或把相邻读数上下错开；仍放不下就拆页。不要靠脚本在打开后再避让。

### 折线：何时达到最高

用于等间隔时点上的单一指标。

- 横轴按给定时点等距排列，从左到右。
- 纵轴从零起，上限取略高于最大观测值的整齐数。
- 先画水平网格虚线，再画底部比较基线。
- 相邻观测点用主墨绿折线连接，线宽约 2。不要画平滑曲线，不要画第二种无关序列。
- 折线与基线之间填疏点面积，疏点用青灰，表示该段水平。
- 每个观测点向基线落下一条 `1 5` 垂线。
- 观测点本身画成小圆点，主序列为实心主墨绿。
- 最高观测值改用强调锈橙：该点、该点读数、必要时该点垂线都用锈橙。若有并列最高，全部标出。
- 每个点就地标出数值。若相邻两点一升一降，标签上下错开，避免叠字。

### 横条：哪一类最大

用于少量类别的单一指标比较。

- 一类一行，从上到下按题目给定顺序排列。题目没有要求排序时，不要改成从大到小。
- 条从同一条竖直基线向右生长，基线用 `4 4` 比较基线。
- 行距由主图高度和行数决定。条的高度取 54 与「行距乘以 0.56」二者中的较小值。
- 常规条用主墨绿中点填充。
- 数值最大的一条改用锈橙强调网点，末端加宽 2 的实心锈橙色帽。若并列最大，这些条都按最大值处理。
- 条的右端外侧标出数值，最大值用锈橙，其余用主墨绿。
- 横轴画出与条长匹配的刻度，刻度含义与单位一致。
- 类别名放在基线左侧，与条的垂直中线对齐。

### 哑铃：同一对象前后差多少

用于同一类别上两个口径的对照。

- 所有行共用一条横轴刻度，从零起，上限取略高于全部两端值的整齐数。
- 每一行：左端点表示前一状态，右端点表示后一状态。若后值小于前值，仍按数值位置放置，不要强行把后值画在右边。
- 前一状态为空心圆，圆心在对应刻度上，圆周用主墨绿，内部为纸白。
- 后一状态为实心圆，填充主墨绿。若该行后值是全图后值中的最大者，实心圆改用强调锈橙。
- 两点之间用高度为 12 的密点横条连接，密点用主墨绿。连接条垂直居中于该行。
- 若两端数值相同，画同心圆：外圈空心、内圈实心，不要画长度为零却看不见的连接。
- 类别名在左侧。图的右侧分两列写出前值与后值，列标题用题目给出的两个系列名。
- 口径不同的任务若存在，必须单独注释。题数或样本范围写进副题，不要画进哑铃内部。

### 热力：哪一格代价最高

用于行列交叉的同一指标。

- 列从左到右、行从上到下，顺序与题目一致。
- 根据行数和列数计算格子宽高，格子之间留 4 至 6 的纸白缝。格子本身保持直角。
- 全图共用一把色标：从 0 到全图最大值，等分成五档。一档最低，五档最高。
- 五档颜色依次为：浅底 `#EFF3F0`、暖阶 `#F4D9BF`、`#EFB080`、`#DE8758`、深锈方向的高档。第五档必须再叠加锈橙网点，网点可用强调锈橙，密度取中点或更密。
- 每一格中央写该格数值，低档用主文字色，高档用纸白或主文字色，以对比足够为准。
- 行名在左侧，列名在格子上方。列名若较长，可略缩小字号，但不得旋转到难以阅读，也不得省略题目中的列名。
- 每一行右侧写出该行合计，合计用等宽数字。合计只用于核对，不要画成多出来的一列热力。
- 色标放在主图下方或右侧，标出低与高，并注明五档是按全图最大值等分。两组热力若同页出现，必须共用同一色标。

组装与自检：

```bash
node scripts/build_presentation.js --in scratch/library --out scratch/library.html --title "城市图书馆的一周"
node scripts/simple_layout_inspector.js scratch/library.html
```

### 7.1 自检清单

中文主标题应能命中京华老宋常规（`KingHwaOldSong`、`KingHwa_OldSong`、`京華老宋体` 或 `京華老宋體`）。若实际渲染成 Noto Serif SC，只说明在线回退生效，不能把它当成京华老宋。分图标题命中粗字面，例如 Noto Sans CJK SC Bold 或苹方 Semibold，说明仍为 Regular。

图形与图注在 1280×720 下对齐；打印时仍能靠点密度、形状和数值辨别差异。折线核对疏点面积、落线、最高点锈橙和逐点标数；横条核对条高上限、最大值强调网点、末端 2 宽实色帽和刻度；哑铃核对空心到实心、高 12 的密点连接条和右侧两列读数；热力核对五档共用全图最大值、最高档锈橙网点和逐行合计。检查每个 SVG 引用在合并后仍命中本图，页面没有脚本。禁用渐变、阴影、圆角卡片、整页网格、重复眉标和品牌水印；不要把参考图直接贴成背景。
