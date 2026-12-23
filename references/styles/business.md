# Style: Business (McKinsey Editorial & Strategic Style)

## 1. 视觉哲学与核心标准
在确保商业论证高密度、高效率传递的前提下，追求**出版级编辑优雅（Editorial Poise）与瑞士网格秩序**：
- **双轨制字阶权威（克制衬线标题 × 精密无衬线数据）**：主标题（Action Title）与分节标题采用 `Songti SC / Noto Serif SC / Georgia` 经典衬线体，传达智识与战略分量；**正文、KPI 数值、表格与图表标注一律采用无衬线体并开启 `tabular-nums`**。摒弃满屏 `800` 特粗体的喧闹感，通过**大字号 + 精炼字重（`600`–`700`）+ 紧字距（`-0.025em`）**营造从容的高管级气度。
- **线条三级克制铁律（Optical Line-Weight Hierarchy）**：严禁在同一视觉区域连续堆叠多条粗黑横线。全场严格遵守三阶线宽：
  1. **结构主线 (`1.5px–2px solid var(--primary)`)**：仅用于表头底线、图表零轴或支柱顶帽，**相邻 40px 内严禁出现第二条粗线**（例如图表区为表格时，`.exhibit-head` 不画底线，由表头自然承接）。
  2. **发丝分割线 (`1px solid var(--grid-line)`)**：用于头部底线、表格行间、栏间呼吸与页脚标尺。
  3. **品牌微锚线 (`40px × 2px` in `var(--accent)`)**：仅在头部底线最左端或封面主标题上方点睛，绝不滥用。
- **单一视觉焦点（Rule of One Focal Point）**：**严禁把整排 KPI 或所有支柱数字都涂成高亮强调色！** 同排 3–4 个指标中，仅将**最具战略突破意义的 1–2 个核心数字**赋予 `var(--accent)`，其余全部回归深邃 `var(--primary)` 墨色，让视线瞬间聚焦。
- **油墨感行业色板（Ink-Printed Domain Palettes）**：放弃高饱和荧光网感色，选用沉稳、具印刷纸墨质感的低饱和宝石/矿物色系，并严格匹配对应色温的中性纸底与灰阶（见第 2 节）。
- **去容器化与克制色带（Anti-Card-itis & Flat Tonal Zones）**：零圆角（`border-radius: 0`）、零阴影（`box-shadow: none`）、零方框牢笼。除表头、合计行及选择性底部启示条（`.takeaway-bar`）外，可在需要强烈视觉对比的页面采用**左右分栏半出血（Split-Bleed）**——一侧保持纯白展示图/表，另一侧以 `var(--primary)` 深墨色或 `var(--bg-surface)` 温润浅灰贴边延伸至画布边缘，用大块面明暗反差替代零碎卡片。
- **呼吸感版心（Generous Editorial Margins）**：画布外边距保持宽裕（`46px 64px 36px 64px`），栏间距 `40px–48px`，图柱纤细挺拔（横向条高 `18px–20px`），以空间秩序承载高密度商业信息。

## 2. 行业主题色板推荐矩阵（Ink-Printed Domain Palettes）

按行业领域同步切换主墨色、油墨感焦点色与**同色温中性色阶**（冷灰 / 矿物绿灰 / 暖石灰 / 象牙纸灰）：

| 业务领域与主题场景 | 主墨色 (`--primary`) | 油墨焦点色 (`--accent`) | 浅高光 (`--accent-light`) | 负向/对比辅色 (`--data-neg`) | 配套中性色阶 (`--bg-surface` / `--table-header` / `--grid-line`) | 适用场景 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01. 科技与医疗健康 (默认)** | `#0B1F33` (深邃海军墨) | `#005EA2` (麦肯锡钴蓝) | `#0086C9` (晴朗天蓝) | `#9F1239` (克制绛红) | 冷灰：`#F8FAFC` / `#F1F5F9` / `#E2E8F0` | 医疗生物、企业云、AI 与前沿科技 |
| **02. 绿色能源与可持续 (ESG)** | `#0F291E` (深云杉墨绿) | `#0D7A58` (典雅松石绿) | `#10B981` (清透薄荷) | `#9F1239` (克制绛红) | 矿物灰：`#F6F9F7` / `#ECF3EF` / `#DCE6E0` | 储能新能源、ESG 披露、循环经济 |
| **03. 新消费与品牌出海** | `#1C1917` (深石板曜黑) | `#B44318` (烧赭赤陶橙) | `#DC6832` (暖陶亮橙) | `#57534E` (深暖岩灰) | 暖石灰：`#FAFAF9` / `#F4F3F1` / `#E7E5E2` | 消费品、零售连锁、DTC 出海品牌 |
| **04. 金融资本与资产管理** | `#141923` (深沉玄青黑) | `#8C1D2C` (波尔多酒红) | `#B83244` (资本绯红) | `#64748B` (冷岩板灰) | 象牙灰：`#FAF9F7` / `#F3F1ED` / `#E5E1DA` | 投行并购、PE/VC 募资、资管与风控 |
| **05. 高端制造与智能硬件** | `#18181B` (冷轧石墨黑) | `#B45309` (精工古铜琥珀) | `#D97706` (暖金琥珀) | `#52525B` (深钢灰) | 中性灰：`#FAFAFA` / `#F4F4F5` / `#E4E4E7` | 汽车出行、半导体、智能硬件与供应链 |
| **06. 董事会治理与审计合规** | `#09090B` (纯粹极黑) | `#334155` (冷钛深岩灰) | `#64748B` (高亮铂灰) | `#991B1B` (警示暗红) | 冷灰：`#F8FAFC` / `#F1F5F9` / `#E2E8F0` | 董事会决议、法务审计、年度述职 |

> **图表负向色优雅原则**：当主题焦点色已属暖红/橙系（如 03 消费赤陶、04 金融酒红、05 制造琥珀）时，瀑布图或双向图中的负向拖累项**优先使用深岩灰（`--data-neg`）或空心细描边柱**，避免“暖橙撞深红”的色相浑浊感；在冷色主题（科技蓝、ESG 绿）中可使用克制绛红 `#9F1239`。图表基准/同业项统一使用 `--data-muted`（`#94A3B8` / `#A8A29E`）。

## 3. 核心字阶与微排版体系

| 层级 | 字体与字号 | 字重与字距 | 色值与适用场景 |
| :--- | :--- | :--- | :--- |
| **封面主标题** | 衬线 `40px–42px`，行高 `1.24` | `700`，`-0.015em` | `#FFFFFF`；2 行以内，极具战略分量 |
| **内容页 Action Title (`h1`)** | 衬线 `25px–26px`，行高 `1.26` | `700`，`-0.015em` | `var(--primary)`；力求 1 行精炼直达结论（≤28 字） |
| **副标题 / 导语 (`p.lead`)** | 无衬线 `13.5px`，行高 `1.5` | `400`，`0` | `var(--text-light)`；补充口径、时间范围或核心逻辑 |
| **Hero KPI 数值** | **无衬线** `32px–38px`，`tabular-nums` | **`600`–`700`**，`-0.03em` | 仅核心焦点用 `var(--accent)`，其余用 `var(--primary)`；单位缩小至 `13px–14px` 常规体 |
| **模块/图表标题 (`h2`)** | 衬线 `17px`（或无衬线 `14px` `700` 作图题） | `700` | `var(--primary)`；图表标题配右侧 `12px` 浅色单位标注 |
| **正文与要点 (`p, li`)** | 无衬线 `13.5px`，行高 `1.6` | `400` | `var(--text-main)`；关键句首加粗 `font-weight: 600` |
| **表格正文 / 图表标注 / 脚注** | 无衬线 `12px–12.5px`，`tabular-nums` | `400` / `600` | 严格 ≥ 12px；数值列右对齐 |

## 4. 主题样式模板
```css
:root {
  /* 基础骨架变量（按第 2 节行业色板替换 --primary / --accent / --data-neg 及中性色阶） */
  --primary: #0B1F33;
  --accent: #005EA2;
  --accent-light: #0086C9;
  --bg-base: #FFFFFF;
  --bg-surface: #F8FAFC;
  --table-header: #F1F5F9;
  --text-main: #1E293B;
  --text-light: #52637A;
  --grid-line: #E2E8F0;
  --data-muted: #94A3B8;
  --data-neg: #9F1239;
  --font-serif: "Songti SC", "Noto Serif SC", "Georgia", "SimSun", serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "PingFang SC", Arial, sans-serif;
  --font-family: var(--font-sans);
}

.slide {
  font-family: var(--font-sans);
  background: var(--bg-base);
  color: var(--text-main);
  padding: 46px 64px 36px 64px;
  gap: 18px;
}
/* 头部微锚线：发丝底线 + 左侧 40px 品牌色微段，精致不喧宾夺主 */
.slide-header {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--grid-line);
  position: relative;
}
.slide-header::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 44px;
  height: 2px;
  background: var(--accent);
}
h1 {
  font-family: var(--font-serif);
  font-size: 25.5px;
  font-weight: 700;
  letter-spacing: -0.015em;
  margin: 0 0 6px 0;
  color: var(--primary);
  line-height: 1.26;
}
h2 {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 8px 0;
  color: var(--primary);
  line-height: 1.3;
}
p.lead {
  font-family: var(--font-sans);
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--text-light);
  margin: 0;
}
p, li {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--text-main);
  margin: 0 0 10px 0;
}
strong { color: var(--primary); font-weight: 600; }
.kpi-num {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.03em;
  font-weight: 700;
  line-height: 1.08;
}
```

## 5. 标志性组件与视觉工艺
```css
/* 1. 编号小标（语种与正文一致，如 01 / 维度名） */
.num {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.05em;
  display: block;
  margin-bottom: 6px;
}

/* 2. 图表区标题条：用于 SVG 图表或右侧论点区；若下方紧跟表格则添加 .no-rule 避免双线叠加 */
.exhibit-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: 8px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--grid-line);
}
.exhibit-head.no-rule {
  border-bottom: none;
  padding-bottom: 0;
  margin-bottom: 8px;
}
.exhibit-title {
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 700;
  color: var(--primary);
}
.exhibit-unit {
  font-size: 12px;
  color: var(--text-light);
}

/* 3. 权威金融级表格：零竖线、顶部细封口、右对齐数值、合计行柔和浅底 */
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th {
  background: var(--table-header);
  text-align: left;
  padding: 9px 12px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--primary);
  border-top: 1.5px solid var(--primary);
  border-bottom: 1px solid var(--primary);
}
td {
  border-bottom: 1px solid var(--grid-line);
  padding: 10px 12px;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--text-main);
}
th.num-col, td.num-col { text-align: right; }
tr.total-row td {
  background: var(--bg-surface);
  font-weight: 700;
  color: var(--primary);
  border-top: 1px solid var(--primary);
  border-bottom: 1.5px solid var(--primary);
}

/* 4. 优雅底部启示条（Takeaway Strip：发丝顶线 + 浅底 + 竖线分隔标签；仅用于 50%–65% 的数据/诊断页） */
.takeaway-bar {
  background: var(--bg-surface);
  border-top: 1px solid var(--grid-line);
  border-bottom: 1px solid var(--grid-line);
  padding: 11px 18px;
  display: flex;
  align-items: baseline;
  gap: 14px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-main);
}
.takeaway-bar .tag {
  flex: 0 0 auto;
  font-size: 12px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.04em;
  padding-right: 12px;
  border-right: 1px solid var(--grid-line);
}

/* 5. 出版级深色封面（右侧极浅发丝建筑网格 + 底部竖线分栏 KPI 带；数字统一纯白 #FFFFFF，焦点项用 --accent-light 标签点亮，避免暗底淡粉/荧光字） */
.slide.cover {
  background: var(--primary);
  color: #FFFFFF;
  padding: 56px 68px 40px 68px;
}
.slide.cover .cover-accent-rule {
  width: 48px; height: 2.5px; background: var(--accent-light); margin-bottom: 24px;
}
.slide.cover h1 {
  font-family: var(--font-serif);
  font-size: 40px;
  line-height: 1.24;
  color: #FFFFFF;
}
.slide.cover .cover-kpis > div:not(:first-child) {
  border-left: 1px solid rgba(255,255,255,0.14);
  padding-left: 24px;
}

/* 6. 左右分栏半出血布局（Split-Bleed：覆盖 .slide padding:0; gap:0; 两侧各自保留安全内边距且页脚同基线对齐） */
.slide.split-bleed {
  padding: 0;
  gap: 0;
  display: grid;
}
.slide.split-bleed.bleed-right { grid-template-columns: 1.85fr 1fr; }
.slide.split-bleed.bleed-left  { grid-template-columns: 1fr 1.85fr; }
.bleed-pane-light {
  background: var(--bg-base);
  padding: 46px 48px 36px 64px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  min-height: 0;
}
.slide.split-bleed.bleed-left .bleed-pane-light {
  padding: 46px 64px 36px 48px;
}
.bleed-pane-dark {
  background: var(--primary);
  color: #FFFFFF;
  padding: 46px 52px 36px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  min-height: 0;
}
.bleed-pane-tinted {
  background: var(--table-header);
  color: var(--text-main);
  border-left: 1px solid var(--grid-line);
  padding: 46px 52px 36px 44px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  min-height: 0;
}
.bleed-pane-dark .slide-footer {
  border-top-color: rgba(255,255,255,0.14);
  color: rgba(255,255,255,0.58);
}

/* 7. 底部标尺 */
.slide-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid var(--grid-line);
  font-size: 12px;
  color: var(--text-light);
}
```

## 6. 咨询级版式与图表模式库（按内容逻辑选用）

版式选择始终以**内容表达与论证清晰度优先**；在不需要跨页平行对比的前提下，避免全篇无脑套用单一双栏模板，可按论证逻辑在以下 **8 种出版级版式**中灵活组合：
1. **顶部 KPI 指标带 + 双栏证据（KPI Strip + Split Exhibit）**：顶部 4 列无边框指标带（带纵向极浅发丝分隔，仅 1–2 个指标用 `--accent` 聚焦），下方左金融表（`.exhibit-head.no-rule` 消除双线）、右战略解读。
2. **瀑布桥接图 + 杠杆拆解（Waterfall Bridge + Levers）**：左侧内联 SVG 瀑布图（起终点 `--primary`、正向 `--accent`、负向 `--data-neg`、极细虚线连接、直标数值），右侧拆解核心驱动杠杆。
3. **纤细水平条形图 / 双向发散条形图 + 行动洞察（62/38 Chart & Commentary）**：条高收窄至 `18px–20px`、行距宽裕，配顶部参考线标签与右侧括弧标注。
4. **多折线趋势与利差图（Direct-Labeled Trend Line Chart）**：内联 SVG 折线图（主曲线 `2.2px var(--accent)` + 基准曲线 `1.5px var(--data-muted)` + 6% 极淡面积衬底），**曲线末端直接标名与数值**，彻底取消笨重的底部图例框。
5. **2×2 战略组合矩阵（Crosshair Portfolio Matrix）**：纯白画布上绘制极细十字基准轴（`1px` 虚线 + 象限淡字标注），用不同半径与双色（`--accent` 核心聚焦 vs `--primary` / `--data-muted` 其余项）实心圆呈现资产/业务优先级，绝不套外框。
6. **三支柱战略架构（3-Pillar Architecture）**：3 列等宽，顶帽 `1.5px solid var(--primary)` + 中文编号 + 量化锚点 + 3 条结构化论述 + 底部验证指标（不加 `.takeaway-bar`，保持呼吸感）。
7. **结构化评估矩阵 / Harvey Balls**：零竖线金融表格辅以 SVG 实心/半圆/空心圆呈现就绪度、成熟度或风险等级。
8. **分阶段执行路线图 + 治理护栏（Phased Roadmap + Governance）**：上方阶段里程碑表，下方 3 列治理护栏，紧凑均衡无断层。
9. **左右分栏半出血对比页（Split-Bleed Contrast，建议占整份 Deck 15%–35%）**：按内容需要选用两种明暗节奏：
   - **左白证据 + 右深墨出血（`bleed-right` + `bleed-pane-dark`）**：左 65% 纯白放精炼 Action Title 与核心图表/表格，右 35% 深墨色贴边承接 Hero 结论大数字与 2–3 条高管决策行动，适合“数据论证 → 强力收口”页。
   - **左深墨锚板 + 右白拆解（`bleed-left` + `bleed-pane-dark`）**：左 35% 深墨色贴边承载战略总论断与核心锚点 KPI，右 65% 纯白展开结构化矩阵、对比表或分步机制，适合战略转折与重点拆解页。
   - **左白主图 + 右浅灰出血（`bleed-right` + `bleed-pane-tinted`）**：右侧采用 `var(--table-header)` 温润浅灰贴边配发丝接缝，适合温和的“左图右深度解读”，层次清晰且零压迫感。
   - **对齐与重心纪律**：左右两栏底部的来源脚注与页码须各自置于栏底同一水平基线（均 `padding-bottom: 36px`）；`bleed-right` 中左侧 Action Title 宜精炼至 18–22 字以防挤压图表；`bleed-left` 中右侧白区宜以双层结构或底部 `.takeaway-bar` 收口，与左侧深色锚板保持垂直视觉重心均衡；深色出血栏内数字保持纯白 `#FFFFFF`，仅用 `--accent-light` 点亮小标或顶条。

### 6.1 SVG 图表防碰撞与标注铁律（Chart Annotation Clearance）
- **图层顺序**：网格线与参考线必须在 SVG **最底层**，柱体/折线在中层，所有数值与文字标注在**最顶层**。
- **横向参考线标签**：必须置于图表**左侧低柱上方空隙**或**图题右侧图例区**，严禁放在高柱体后方；若参考线与深色柱顶间距小于 18px，须将参考线图例移至 `.exhibit-head` 右侧，或将柱顶数值反白置于深色柱体内部顶端。
- **纵向参考线标签**：必须置于**图表顶部空白区**（远离 X 轴刻度），若参考线可能穿过数据标签，必须为文字垫加纯白 `<rect fill="#FFFFFF">` 遮罩。
- **正负双向条形图左缓冲**：最左侧负向柱体终点与 Y 轴类目文字右边界之间必须预留 **≥ 60px 缓冲带**，严禁负值数字撞击类目名称。
- **气泡矩阵标注防挤出**：2×2 矩阵中半径 `< 44px` 的圆内最多放 1 个简短词或单个数字，多行名称与数值统一置于圆外侧留白区，严禁文字贴边触碰圆弧。
- **封面大标题断行洁癖**：40px 封面衬线标题避免在双字词中间断行（必要时微调 `max-width` 或精准 `<br>` 断句）。
- **序号语种统一**：中文 Deck 使用 `01`、`02` 或 `01 / 维度名`，不夹杂英文全大写 `PILLAR 01` 前缀。

## 7. 严格禁忌
- ❌ **严禁机械眉标 (Anti-Eyebrow/Kicker)**：内容页严禁在主标题上方添加全大写英文分类小标签（如 `EXECUTIVE SUMMARY`、`KEY FINDINGS`）。
- ❌ **严禁粗线连续堆叠**：严禁在 40px 垂直间距内连续画两条 `1.5px–2px` 深色实线（如表格上方的 `.exhibit-head` 再画粗黑底线）。
- ❌ **严禁焦点色泛滥**：同排 KPI 或支柱大数字严禁全部刷成 `--accent`，每页焦点色大数字原则上不超过 1–2 处。
- ❌ **严禁卡片方框病、插图牢笼化与左侧粗彩条**：绝不使用封闭灰底边框卡片、图外方框或 `border-left: 3px/4px solid <color>` 告警便签条。
- ❌ **严禁在 KPI 与表格中使用跳动旧式衬线数字**：财务指标与表格数字一律无衬线 + `tabular-nums`，禁止使用 `font-weight: 800` 过粗黑块字。
- ❌ **严禁跨主题死板用色 & 彩虹分色**：按第 2 节匹配油墨感行业色板与同色温中性灰阶。
- ❌ **严禁圆角、投影与表格竖线**：全场 `border-radius: 0`、`box-shadow: none`，表格仅保留横向分割线。
- ❌ **严禁下半页大面积空洞或每页机械重复 `.takeaway-bar`**：灵活控制底部节奏，禁止用 `justify-content: space-between` 在中部扯出断层。

## 8. 标准参考页（KPI 指标带 + 无双线金融表 + 优雅启示条）
示范头部微锚线、单焦点色克制用法、`.exhibit-head.no-rule` 消除双线叠加与发丝启示条。可见文字严格 ≥ 12px。

```html
<div class="slide">
  <header class="slide-header">
    <h1>海外订阅收入占比升至 42%，交付周期缩短一半兑现毛利抬升</h1>
    <p class="lead">2026 年第三季度经营回顾。收入、交付与毛利均按同一模拟口径统计。</p>
  </header>
  <main class="slide-main" style="display:flex; flex-direction:column; gap:18px;">
    <div style="flex:1; min-height:0; display:grid; grid-template-columns:1.28fr 0.72fr; gap:44px; align-items:start;">
      <section>
        <div class="exhibit-head no-rule">
          <span class="exhibit-title">核心经营指标季度表现</span>
          <span class="exhibit-unit">模拟口径 · 单位见表</span>
        </div>
        <table>
          <thead>
            <tr><th>经营指标</th><th class="num-col">2026 Q3</th><th class="num-col">同比变动</th><th class="num-col">目标达成</th></tr>
          </thead>
          <tbody>
            <tr><td>海外订阅收入占比</td><td class="num-col">42.0%</td><td class="num-col">+6.0 pp</td><td class="num-col">105%</td></tr>
            <tr><td>年度经常性收入增速</td><td class="num-col">35.2%</td><td class="num-col">+4.8 pp</td><td class="num-col">101%</td></tr>
            <tr><td>平均客户交付周期</td><td class="num-col">18 天</td><td class="num-col">-27 天</td><td class="num-col">112%</td></tr>
            <tr class="total-row"><td>综合交付毛利率</td><td class="num-col">38.4%</td><td class="num-col">+9.0 pp</td><td class="num-col">108%</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <div class="exhibit-head">
          <span class="exhibit-title">管理层核心洞察</span>
          <span class="exhibit-unit">行动重点</span>
        </div>
        <div style="margin-bottom:16px;">
          <div style="font-size:12px; color:var(--text-light); margin-bottom:4px;">交付周期压缩幅度</div>
          <div class="kpi-num" style="font-size:36px; color:var(--accent);">-60<span style="font-size:14px; font-weight:400; color:var(--text-light); margin-left:2px;">%</span></div>
        </div>
        <p><strong>增长来自续约而非一次性项目</strong>：海外订阅制占比突破 42%，现金流可预测性显著增强。</p>
        <p><strong>实施效率直接转化为毛利</strong>：自动化交付工作流将周期从 45 天压至 18 天，节省工时未流向低价定制。</p>
      </section>
    </div>
    <div class="takeaway-bar">
      <span class="tag">管理启示</span>
      <span>下季度仅锁定两项动作：将续约预警提前至到期前 90 天，并将高频交付流程固化为标准复用组件。</span>
    </div>
  </main>
  <footer class="slide-footer">
    <span>模拟数据 · 集团财务中心 2026 年第三季度经营口径</span>
    <span>03 / 06</span>
  </footer>
</div>
```
