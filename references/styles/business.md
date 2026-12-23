# Style: Business (McKinsey Strategic Style)

## 1. 视觉哲学与核心标准
- **双轨制字阶权威（Georgia 衬线标题 + 无衬线正文）**：主标题与分节标题采用 `Georgia / 宋体` 等经典衬线体，正文、数据指标与注释采用现代无衬线体。本机若已安装 Bower 可优先使用，否则回退 Georgia。标题与正文形成“古典智识权威 × 现代商业效率”的出版级质感。
- **Action Title 核心论点标题铁律**：每页大标题必须是完整的**管理结论判断句（So-What / Takeaway）**，而非机械的模块名词。读者仅扫视全篇大标题即可获知严密完整的战略闭环。
- **行业语义化色板推荐（Domain-Adaptive Single Focal Color）**：**严禁千篇一律死板套用蓝色**！主色（`--primary`）与强调高光（`--accent`）必须根据汇报主题与行业属性智能匹配推荐（详见下文「行业主题色板推荐矩阵」）。核心铁律是：**单色聚焦**，平级模块同色，唯一强调色留给核心指标或关键结论，全场严禁彩虹分色。
- **绝对去容器化（De-cardification & Anti-Cage）**：严禁机械堆砌封闭灰底方盒，严禁将矢量图腾装进方框牢笼（No Cage）。图形直接融入纯白底色，仅靠字阶反差与 1px 发丝细线（`var(--grid-line)`）界定层级。
- **权威发丝表格**：全场零竖线，表头覆以浅底（`var(--table-header)`）并以 2px 深色底线截断，内部以 1px 发丝横线分割。
- **纯粹直角、零阴影、无渐变**：全场 0 圆角（`border-radius: 0`），0 阴影（`box-shadow: none`）。

## 2. 行业主题色板推荐矩阵（Domain Palettes）

根据演示文稿的**行业领域与业务性质**，自适应推荐或让用户选择对应的色板方案；底层版式与衬线 Action Title 保持一致，色彩基调自然映射业务语义：

| 业务领域与主题场景 | 主基石色 (`--primary`) | 焦点高光色 (`--accent`) | 辅助强调 (`--accent-light`) | 适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **01. 科技与医疗健康 (默认)** | `#051C2C` (深邃海军蓝) | `#0077C8` (电光冷蓝) | `#00A3E0` (明亮青蓝) | 医疗生物、企业云、AI 与前沿科技、代谢健康 |
| **02. 绿色能源与可持续 (ESG)** | `#0F291E` (深云杉墨绿) | `#059669` (高光翡翠绿) | `#10B981` (明亮薄荷) | 储能新能源、ESG 披露、农业与食品科技、循环经济 |
| **03. 新消费与品牌出海** | `#1C1917` (深石板曜黑) | `#C2410C` (经典麦肯锡暖橙)| `#EA580C` (赤陶活力橙) | 消费品、零售连锁、文娱出海、DTC 品牌叙事 |
| **04. 金融资本与资产管理** | `#111827` (深沉炭黑) | `#991B1B` (波尔多酒红) | `#DC2626` (资本高光红) | 投资并购、PE/VC 募资、银行证券、财富管理 |
| **05. 高端制造与智能硬件** | `#18181B` (冷轧石墨黑) | `#D97706` (工业工程琥珀) | `#F59E0B` (安全亮黄) | 汽车出行、半导体制造、智能硬件、供应链与物流 |
| **06. 董事会治理与审计合规** | `#09090B` (纯粹极黑) | `#475569` (冷钛金灰) | `#94A3B8` (高亮铂金) | 董事会决议、法务合规审计、年度管理层述职 |

## 3. 主题样式模板
```css
:root {
  /* 基础骨架变量（根据上表领域配置切换 --primary 与 --accent） */
  --primary: #051C2C;       /* 主深色：封面背景、大标题、表头主线 */
  --accent: #0077C8;        /* 唯一焦点色：核心指标大字、关键结论 */
  --accent-light: #00A3E0;  /* 辅助高光色：深色封面的副高光 */
  --bg-base: #FFFFFF;
  --bg-surface: #F8FAFC;
  --table-header: #F1F5F9;
  --text-main: #1E293B;
  --text-light: #52637A;
  --grid-line: #E2E8F0;
  --font-serif: "Georgia", "Songti SC", "SimSun", serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-family: var(--font-sans);
}

.slide {
  font-family: var(--font-sans);
  background: var(--bg-base);
  color: var(--text-main);
}
h1 {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 6px 0;
  color: var(--primary);
  line-height: 1.25;
}
h2 {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: var(--primary);
}
p.lead {
  font-family: var(--font-sans);
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--text-light);
  margin: 0;
}
p, li {
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text-light);
}
strong {
  color: var(--text-main);
}
```

## 4. 标志性特征
```css
/* 麦肯锡大序号 */
.num {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
  margin-bottom: 8px;
  display: inline-block;
}

/* 权威表格：全场零竖线，纯靠发丝横线 */
table {
  width: 100%;
  border-collapse: collapse;
}
th {
  background: var(--table-header);
  text-align: left;
  padding: 10px 14px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--primary);
  border-bottom: 2px solid var(--primary);
}
td {
  border-bottom: 1px solid var(--grid-line);
  padding: 11px 14px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--text-main);
}
tr:last-child td {
  border-bottom: 1px solid var(--primary);
}

/* 封面铺满高贵深色 */
.slide.cover {
  background: var(--primary);
  color: #FFFFFF;
}
.slide.cover h1 {
  font-family: var(--font-serif);
  font-size: 42px;
  color: #FFFFFF;
}
.slide.cover p {
  color: #CBD5E1;
}

/* 底部标尺 */
.slide-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--grid-line);
  font-size: 12px;
  color: var(--text-light);
}
```

## 5. 严格禁忌
- ❌ **严禁机械眉标 (Anti-Eyebrow/Kicker)**：彻底禁止在主标题上方机械添加全大写英文分类小标签（如 `EXECUTIVE SUMMARY`、`KEY FINDINGS`）。大标题直接表达核心论点，让文字自身具备权威。
- ❌ **严禁插图牢笼化与视线错位 (Borderless Organic Visuals & Alignment)**：矢量图形（流程图、冰山、飞轮、机制图）严禁包裹在带深色底和外框的方形盒子里，必须自然融入页面白底；左右图文混排时，图解切线与右侧文本模块必须在水平视觉线上严格对齐。
- ❌ **严禁卡片方框病 (Anti-Card-itis)**：严禁不假思索地将平级要点全部塞进带浅灰背景的封闭矩形卡片中。优先采用开放式纯排版，利用对齐和发丝细线区分层级。
- ❌ **严禁左侧粗彩条 (Anti-Border-Strip)**：彻底禁止在卡片、列表项、分栏、引用框或结论栏使用 `border-left: 3px/4px solid <color>`（廉价告警便签感）。需要强调时使用大字号、粗体或醒目大数字。
- ❌ **严禁跨主题死板用色**：严禁把所有行业都无脑套用蓝色。新能源必须优先考虑深林墨绿，消费零售考虑暖橙赤陶，金融风控考虑沉稳酒红或金铜。
- ❌ **严禁单页彩虹分色**：选定该主题的 `--primary` 和 `--accent` 后，全场平级模块同色，严禁给并列卡片或表格标签分别赋予红黄蓝绿等不同彩边或彩块。
- ❌ **严禁圆角与投影**：全场 0 圆角（`border-radius: 0`），0 模糊阴影（`box-shadow: none`），严禁无意义装饰渐变。
- ❌ **严禁表格竖线**：表格仅允许横向贯穿分割线。

## 6. 标准参考页
仅示范本风格的视觉语言。标题直接写结论，不加眉标，不用卡片。可见文字不小于 12px。

```html
<div class="slide">
  <header class="slide-header">
    <h1>海外订阅收入占比升至 42%，交付周期缩短一半</h1>
    <p class="lead">2026 年第三季度经营回顾。收入、交付与毛利均按同一模拟口径统计。</p>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1.15fr 0.85fr; gap:36px;">
    <section>
      <span class="num">01</span>
      <h2>收入质量继续改善</h2>
      <p>海外订阅制收入占比突破 42%，年度经常性收入保持 35% 的模拟复合增速。增长来自续约，而不是一次性项目。</p>
      <table>
        <thead><tr><th>指标</th><th>本季</th><th>同比</th></tr></thead>
        <tbody>
          <tr><td>订阅收入占比</td><td>42%</td><td>+6 个百分点</td></tr>
          <tr><td>交付周期</td><td>18 天</td><td>-27 天</td></tr>
          <tr><td>交付毛利率</td><td>38%</td><td>+9 个百分点</td></tr>
        </tbody>
      </table>
    </section>
    <section>
      <span class="num">02</span>
      <h2>效率提升已经兑现到毛利</h2>
      <p>自动化工作流把客户交付周期从 45 天压缩到 18 天。节省的实施工时没有被新增项目吃掉，毛利同步抬升。</p>
      <p>下一步只保留两条动作：把续约预警提前到到期前 90 天，并把交付手册收成可复用组件。</p>
    </section>
  </main>
  <footer class="slide-footer"><span>模拟数据 · 集团财务中心 2026 年第三季度经营口径</span><span>03 / 06</span></footer>
</div>
```
