# Style: Business (McKinsey Editorial & Strategic Style)

## 1. 风格定位与视觉哲学
适用于高管战略汇报、董事会材料、财务与经营复盘、行业研究报告、技术白皮书及投融资决策。在确保商业与研究论证高密度、高效率传递的前提下，追求**麦肯锡 MGI 出版级编辑优雅（Editorial Poise）、克制数据新闻感与瑞士网格秩序**：
- **无衬线字阶权威（大字号精炼粗体主标题 × 克制正文与等宽数据）**：封面主标题、内容页主标题（Action Title `h1`）、区块小标题（`h2` / `.exhibit-title` / 支柱标题）、正文、KPI 数值、表格与图表标注**统一采用现代无衬线体**（`PingFang SC / Helvetica Neue / Segoe UI`），数据一律开启 `tabular-nums`。摒弃满屏 `800` 特粗体的喧闹感，通过**大字号 + 精炼字重（`600`–`700`）+ 紧字距（`-0.02em` ~ `-0.03em`）**营造高管级冷静气度。
- **MGI 出版级图表语法（去网格、去 Y 轴脊线、白缝切分、虚线预测、增量括号）**：
  - **短刻度、零横网、去 Y 轴黑脊**：图表优先使用**单条清晰底基线（`1px`）+ 浅灰短刻度（4–5px）+ 直接数值标注**（深色柱内反白或顶端直标），**不画横贯全图的灰网格线，也不画重黑 L 形 Y 轴竖脊线**。
  - **白缝与同色系三阶层次**：多段堆叠柱、面积图、Marimekko 或热力矩阵均以同色板内的 **`--primary`（深墨）→ `--accent`（油墨焦点）→ `--accent-light`（清透高光）→ `--accent-tint`（极浅底）**构建阶梯，相邻色块之间留 **`1px–1.5px` 纯白发丝缝隙**，呈现印刷级锐利感。热力矩阵单元格内采用**带 `4–6px` 白色呼吸边距的独立色瓦**（`.heat-tile`）与**组间断开的列组顶帽**，杜绝 Excel 式满格填色。
  - **实绩 vs 预测区分**：历史实绩用实心主墨色，**预测/规划/待验证数据**可用**虚线描边空心柱（`fill: none; stroke: var(--accent); stroke-dasharray: 4 3`）**直觉区分，无需引入杂色。
  - **增量括号与小多图**：跨期跃升（如 `~10×`、`+454%`）用**极细水平括号 + 虚线垂脚**直接锚定起止点；多维对比优先拆分为 **2–3 个同步小多图（Small Multiples）**，彼此仅用一条 `1px` 竖向发丝线分隔；仅当多图共享同一系列口径时合用顶部行内图例，口径不同则各自在子图内直接标名。
- **线条三级克制铁律**：严禁在同一视觉区域 40px 内连续堆叠两条粗黑横线。全场严格遵守二阶主线宽：`1.5px–2px solid var(--primary)` 仅用于零轴与热力列组顶帽；表格封口、合计收口与并列区块分隔一律用 `1px`；并列支柱/护栏只用 `28px` 短顶标，**禁止每列拉满 `2px` 通栏顶线**。`1px solid var(--grid-line)` 用于头部底线、小多图分隔、列间发丝与页脚。内容页头部底线保持纯粹通栏 `1px` 细线，**不在左端额外叠加短彩色装饰条**。
- **单一视觉焦点（Rule of One Focal Point）**：同排 3–4 个指标中，仅将**最具战略突破意义的 1–2 个核心数字**赋予 `var(--accent)`，其余全部回归深邃 `var(--primary)` 墨色；深色封面/深色出血栏内大数字统一用纯白 `#FFFFFF`，仅以 `--accent-light` 点亮焦点标签。
- **去容器化与分栏明暗反差**：全场 0 圆角（`border-radius: 0`）、0 阴影（`box-shadow: none`）、零灰框牢笼。善用**左右分栏半出血（Split-Bleed）**的大块面深浅对比，以及**双色战略框架块**（上半实心色块承载核心命题 + 下半白底发丝框承载证据指标）替代零碎卡片。

## 2. 色彩与字阶系统

### 2.1 行业主题色板推荐矩阵（Ink-Printed Domain Palettes）
按行业领域同步切换主墨色、油墨感焦点色、浅高光、极浅底色（`--accent-tint`）与**同色温中性色阶**；图表多系列与热力矩阵严格在同套色板的 3–4 阶内展开；暖色/红系主题的负向拖累柱优先用深岩灰（`--data-neg`），避免暖橙撞深红：

| 业务领域与主题场景 | 主墨色 (`--primary`) | 油墨焦点色 (`--accent`) | 浅高光 (`--accent-light`) | 极浅底 (`--accent-tint`) | 负向辅色 (`--data-neg`) | 配套中性色阶 (`--bg-surface` / `--table-header` / `--grid-line`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **01. 科技与医疗健康 (默认)** | `#0B1F33` (深邃海军墨) | `#005EA2` (麦肯锡钴蓝) | `#38BDF8` (晴朗天蓝) | `#EBF5FF` (冰蓝轻底) | `#9F1239` (克制绛红) | 冷灰：`#F8FAFC` / `#F1F5F9` / `#E2E8F0` |
| **02. 绿色能源与可持续 (ESG)** | `#0F291E` (深云杉墨绿) | `#0D7A58` (典雅松石绿) | `#10B981` (清透薄荷) | `#E8F7F1` (薄荷轻底) | `#9F1239` (克制绛红) | 矿物灰：`#F6F9F7` / `#ECF3EF` / `#DCE6E0` |
| **03. 新消费与品牌出海** | `#1C1917` (深石板曜黑) | `#B44318` (烧赭赤陶橙) | `#FB923C` (暖陶亮橙) | `#FDF2EC` (暖陶轻底) | `#57534E` (深暖岩灰) | 暖石灰：`#FAFAF9` / `#F4F3F1` / `#E7E5E2` |
| **04. 金融资本与资产管理** | `#141923` (深沉玄青黑) | `#8C1D2C` (波尔多酒红) | `#B83244` (资本绯红) | `#FBF0F2` (绯红轻底) | `#64748B` (冷岩板灰) | 象牙灰：`#FAF9F7` / `#F3F1ED` / `#E5E1DA` |
| **05. 高端制造与智能硬件** | `#18181B` (冷轧石墨黑) | `#B45309` (精工古铜琥珀) | `#F59E0B` (暖金琥珀) | `#FEF6E7` (暖琥轻底) | `#52525B` (深钢灰) | 中性灰：`#FAFAFA` / `#F4F4F5` / `#E4E4E7` |
| **06. 董事会治理与审计合规** | `#09090B` (纯粹极黑) | `#334155` (冷钛深岩灰) | `#94A3B8` (高亮铂灰) | `#F1F5F9` (冷铂轻底) | `#991B1B` (警示暗红) | 冷灰：`#F8FAFC` / `#F1F5F9` / `#E2E8F0` |
| **07. 智能电动与蔚来绿** | `#0D2439` (深蔚来绿) | `#00A3A6` (蔚来青绿) | `#22D3EE` (晴空亮青) | `#F2F8F9` (冰川浅青) | `#DC2626` (告警红) | 冷铝灰：`#F6F8FA` / `#EEF3F4` / `#E2E8F0` |

用户点名 NIO、蔚来或蔚来绿时，使用本风格与色板 07。字阶、表格、图表、页眉页脚与组件仍按本规范；色板 07 的正文色为 `--text-main #1E293B`、`--text-light #64748B`、`--data-muted #94A3B8`。深色封面、图表深色区与半页出血用主墨 `#0D2439`（`rgb(13, 36, 57)`），半页出血也可改用冷铝灰浅底。

### 2.2 核心字阶体系
| 层级 | 字体与字号 | 字重与字距 | 色值与适用场景 |
| :--- | :--- | :--- | :--- |
| **封面主标题** | 无衬线 `40px–42px`，行高 `1.22` | `700`，`-0.02em` | `#FFFFFF`；2 行以内，避免双字词中间断行 |
| **内容页 Action Title (`h1`)** | 无衬线 `25px–26px`，行高 `1.24` | `700`，`-0.02em` | `var(--primary)`；力求 1 行精炼直达结论（分栏出血左栏控制在 18–22 字） |
| **副标题 / 导语 (`p.lead`)** | 无衬线 `14px–15px`（疏朗页可至 `16px`），行高 `1.5` | `400` | `var(--text-light)`；补充口径、时间范围或核心逻辑 |
| **Hero KPI 数值** | **无衬线** `32px–38px`，`tabular-nums` | `600`–`700`，`-0.03em` | 仅焦点项用 `var(--accent)`，其余用 `var(--primary)`；单位 `13px–14px` 常规体 |
| **模块/图表小标题 (`h2` / `.exhibit-title`)** | **无衬线** `14.5px–16.5px` | `700`，`-0.01em` | `var(--primary)`；支持**复合图题**：粗体图题后直接紧接常规浅色单位/口径（如 `<strong>交付毛利桥接</strong>，% / pp`），或双行轻排 |
| **正文与要点 (`p, li`)** | 无衬线 `14.5px` 基准（高密 `13.5px` / 常规 `14.5px–15.5px` / 疏朗观点 `16px–18px`），行高 `1.6` | `400`（加粗 `600`） | `var(--text-main)`；按页内密度自主调节，可见文字（含表格/脚注）严格 ≥ 12px |

### 2.3 主题样式模板
```css
:root {
  --primary: #0B1F33;
  --accent: #005EA2;
  --accent-light: #38BDF8;
  --accent-tint: #EBF5FF;
  --bg-base: #FFFFFF;
  --bg-surface: #F8FAFC;
  --table-header: #F1F5F9;
  --text-main: #1E293B;
  --text-light: #52637A;
  --grid-line: #E2E8F0;
  --data-muted: #94A3B8;
  --data-neg: #9F1239;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "PingFang SC", Arial, sans-serif;
  --font-family: var(--font-sans);
}
.slide {
  font-family: var(--font-sans); background: var(--bg-base); color: var(--text-main);
  padding: 46px 64px 36px 64px; gap: 18px;
}
.slide-header { padding-bottom: 14px; border-bottom: 1px solid var(--grid-line); }
h1 { font-family: var(--font-sans); font-size: 25.5px; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 6px 0; color: var(--primary); line-height: 1.24; }
h2 { font-family: var(--font-sans); font-size: 16px; font-weight: 700; letter-spacing: -0.01em; margin: 0 0 8px 0; color: var(--primary); line-height: 1.32; }
p.lead { font-size: 14px; line-height: 1.5; color: var(--text-light); margin: 0; }
p, li { font-size: 14.5px; line-height: 1.6; color: var(--text-main); margin: 0 0 10px 0; } /* 密度自适应：高密 13.5px / 常规 14.5–15.5px / 疏朗 16–18px */
strong { color: var(--primary); font-weight: 600; }
.kpi-num { font-family: var(--font-sans); font-variant-numeric: tabular-nums; letter-spacing: -0.03em; font-weight: 700; line-height: 1.08; }
```

## 3. 版式偏好与空间节奏
整页骨架与通用 CSS 见 [references/layouts.md](../layouts.md)，图表防碰撞规则见 [chart.md](../components/chart.md) 与 [matrix.md](../components/matrix.md)。
- **优先选用的版式原型**：以内容表达优先，在 **L1 全出血深墨封面**、**L2 左右分栏半出血**（`bleed-right` / `bleed-left` / `tinted`，建议占整份 Deck 15%–35% 形成明暗对比）、**L3 KPI 指标带 + 双栏**、**L4 62/38 非对称图表（小多图 / 虚线预测柱 / Marimekko / 瀑布桥接 / 增量括号折线 / 4 阶热力矩阵）**、**L5 三支柱（含双色战略框架块）**、**L6 双层路线图 + Harvey Balls** 中按论证逻辑选用。
- **禁用版式**：禁用 **L7 Bento 卡片网格** 与一切带圆角/阴影的卡片阵列。
- **节奏控制**：底部 `.takeaway-bar` 建议用于 50%–65% 的数据/诊断页；三支柱、双色框架块或路线图页自带收口时不必机械叠加。行研报告与技术白皮书页可采用 `13.5px–14px` 高密正文，将核心图表与关键指标快报紧贴并排（条目间仅用 `1px solid var(--grid-line)` 水平细线分隔，严禁退回封闭线框卡片）。中文分栏序号统一用 `01` 或 `01 / 维度名`，不夹杂英文全大写 `PILLAR 01`。

## 4. 标志性组件与视觉工艺
```css
/* 1. MGI 复合图题条：默认轻量无多余通栏底线（仅需强分隔时加 .with-rule） */
.exhibit-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 10px; }
.exhibit-head.with-rule { padding-bottom: 8px; border-bottom: 1px solid var(--grid-line); margin-bottom: 12px; }
.exhibit-title { font-size: 14.5px; font-weight: 700; color: var(--primary); }
.exhibit-title .qual { font-weight: 400; color: var(--text-light); } /* 同行常规口径，如：市场份额演变，% */
.exhibit-unit { font-size: 12px; color: var(--text-light); }

/* 2. 紧凑行内图例（替代笨重图例框） */
.legend-inline { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin-bottom: 10px; font-size: 12px; color: var(--text-main); }
.legend-inline .item { display: inline-flex; align-items: center; gap: 6px; }
.legend-inline .swatch { width: 9px; height: 9px; flex: 0 0 auto; display: inline-block; }
.legend-inline .swatch.dot { border-radius: 50%; }
.legend-inline .swatch.dashed { background: transparent; border: 1.5px dashed var(--accent); }

/* 3. 小多图竖向发丝分隔容器 */
.small-multiples { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0; }
.small-multiples > .panel { padding: 0 22px; min-width: 0; }
.small-multiples > .panel:first-child { padding-left: 0; }
.small-multiples > .panel:last-child { padding-right: 0; }
.small-multiples > .panel:not(:first-child) { border-left: 1px solid var(--grid-line); }

/* 4. 两类表格分治：
   A. 金融/经营数值表：零竖线、无灰底表头、单线封口、右对齐数值、合计行不加色带
   B. 战略多维对照表 (.matrix-table)：允许极淡竖向发丝线与虚线行分隔，并用 .focus-col 轻染焦点列 */
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th { background: transparent; text-align: left; padding: 0 12px 8px; font-size: 12px; font-weight: 600; color: var(--text-light); border-top: none; border-bottom: 1px solid var(--primary); }
td { border-bottom: 1px solid var(--grid-line); padding: 11px 12px; font-size: 13px; line-height: 1.45; color: var(--text-main); }
td:first-child { color: var(--primary); font-weight: 600; }
th.num-col, td.num-col { text-align: right; }
tbody tr:last-child td { border-bottom: 1px solid var(--primary); }
tr.total-row td { background: transparent; font-weight: 700; color: var(--primary); border-top: none; border-bottom: 1px solid var(--primary); }
table.matrix-table th { background: transparent; color: var(--primary); border-top: none; border-bottom: 1px solid var(--primary); vertical-align: bottom; padding: 0 12px 8px; }
table.matrix-table td { border-bottom: 1px dotted var(--grid-line); vertical-align: top; font-weight: 400; }
table.matrix-table td:first-child { font-weight: 600; }
table.matrix-table th:not(:first-child), table.matrix-table td:not(:first-child) { border-left: 1px solid var(--grid-line); }
table.matrix-table .focus-col { background: var(--accent-tint); border-left-color: var(--accent); }
table.matrix-table tbody tr:last-child td { border-bottom: 1px dotted var(--grid-line); }

/* 4b. 并列区块：短顶标 + 列间发丝，替代每列通栏 2px 顶线 */
.col-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; }
.col-block { display: flex; flex-direction: column; min-height: 0; padding: 0 24px; }
.col-block:first-child { padding-left: 0; }
.col-block:last-child { padding-right: 0; }
.col-block:not(:first-child) { border-left: 1px solid var(--grid-line); }
.col-block::before { content: ""; display: block; width: 28px; height: 2px; background: var(--primary); margin-bottom: 12px; }
.col-block.focal::before { background: var(--accent); }

/* 5. MGI 双色战略框架块（上半实心命题 + 下半白底发丝证据，零圆角零阴影；白底区内数值统一用 --primary 保持克制） */
.framework-block { display: flex; flex-direction: column; }
.framework-block .fb-head { padding: 16px 18px; background: var(--primary); color: #FFFFFF; font-size: 14px; font-weight: 600; line-height: 1.45; }
.framework-block.accent .fb-head { background: var(--accent); }
.framework-block.light .fb-head { background: var(--accent-light); color: var(--primary); }
.framework-block .fb-body { padding: 14px 18px; background: var(--bg-base); border: 1px solid var(--primary); border-top: none; font-size: 13.5px; line-height: 1.55; color: var(--text-main); flex: 1; }
.framework-block.accent .fb-body { border-color: var(--accent); }
.framework-block.light .fb-body { border-color: var(--accent-light); }

/* 5b. 热力矩阵呼吸色瓦与分段列组顶帽（避免满格 Excel 填色） */
.heat-tile { display: flex; align-items: center; justify-content: center; height: 34px; margin: 4px 5px; font-size: 12.5px; font-weight: 600; font-variant-numeric: tabular-nums; }
.group-cap { display: block; padding-bottom: 6px; margin: 0 6px; border-bottom: 2px solid var(--primary); font-size: 12.5px; font-weight: 700; color: var(--primary); text-align: center; }

/* 6. 实心深色序号徽章（用于图解点位与文字编号联动） */
.pin-badge { display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; border-radius: 50%; background: var(--primary); color: #FFFFFF; font-size: 12px; font-weight: 700; flex: 0 0 auto; font-variant-numeric: tabular-nums; }

/* 7. 优雅底部启示条（上下发丝线 + 竖线分隔标签） */
.takeaway-bar { background: var(--bg-surface); border-top: 1px solid var(--grid-line); border-bottom: 1px solid var(--grid-line); padding: 11px 18px; display: flex; align-items: baseline; gap: 14px; font-size: 13px; line-height: 1.5; color: var(--text-main); }
.takeaway-bar .tag { flex: 0 0 auto; font-size: 12px; font-weight: 700; color: var(--accent); letter-spacing: 0.04em; padding-right: 12px; border-right: 1px solid var(--grid-line); }

/* 8. 出版级深色封面（右侧 ≤0.08 透明发丝网格 + 底部竖线分栏 KPI 带） */
.slide.cover { background: var(--primary); color: #FFFFFF; padding: 56px 68px 40px 68px; }
.slide.cover .cover-accent-rule { width: 48px; height: 2.5px; background: var(--accent-light); margin-bottom: 24px; }
.slide.cover .cover-kpis > div:not(:first-child) { border-left: 1px solid rgba(255,255,255,0.14); padding-left: 24px; }

/* 9. 底部标尺（清晰区分口径说明与来源） */
.slide-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--grid-line); font-size: 12px; color: var(--text-light); }
```

## 5. 严格禁忌
- ❌ **严禁机械眉标**：内容页主标题上方禁止全大写英文小标签（如 `EXECUTIVE SUMMARY`、`KEY FINDINGS`）。
- ❌ **严禁粗线连续堆叠**：40px 垂直间距内禁止连续画两条 `1.5px–2px` 深色实线。并列区块禁止使用通栏 `2px` 顶线。
- ❌ **严禁焦点色泛滥与彩虹分色**：同排 KPI 焦点色不超过 1–2 处；多系列图表严格在当前行业色板的 3–4 阶内展开，严禁引入色板外高饱和野色。
- ❌ **严禁卡片方框病、插图牢笼化与左侧粗彩条**：绝不使用封闭灰底边框卡片、图外方框或 `border-left: 3px/4px solid <color>` 便签条（仅 `.framework-block` 双色战略框架块可使用无圆角 1px 同色细框承载底部证据）。
- ❌ **严禁图表视觉噪音**：禁止在柱图/面积图/折线图上铺满横贯画布的深灰网格线或重黑 L 形 Y 轴竖脊线，禁止给图例加边框盒子，禁止将热力矩阵色块填满整个单元格挤成 Excel 网格。
- ❌ **严禁分栏页重复页码**：左右分栏半出血页中，页码只允许出现在最右侧栏底角，左侧栏底角只放数据口径与来源。
- ❌ **严禁在 KPI 与表格中使用旧式衬线数字或 `800` 特粗黑块字**。
- ❌ **严禁圆角、投影与财务数值表竖线**：全场 `border-radius: 0`（除圆形 `.pin-badge` / 图例圆点 / 气泡）、`box-shadow: none`；财务数值表严禁竖线（仅多维战略对照表 `.matrix-table` 可用极淡竖向发丝线）。

## 6. 标准参考页
示范纯净发丝头部底线、单焦点色克制用法、MGI 复合图题（无多余横线）与发丝启示条（分栏半出血骨架见 `references/layouts.md`）。

```html
<div class="slide">
  <header class="slide-header">
    <h1>海外订阅收入占比升至 42%，交付周期缩短一半兑现毛利抬升</h1>
    <p class="lead">2026 年第三季度经营回顾。收入、交付与毛利均按同一模拟口径统计。</p>
  </header>
  <main class="slide-main" style="display:flex; flex-direction:column; gap:18px;">
    <div style="flex:1; min-height:0; display:grid; grid-template-columns:1.28fr 0.72fr; gap:44px; align-items:start;">
      <section>
        <div class="exhibit-head">
          <span class="exhibit-title">核心经营指标季度表现<span class="qual">，模拟口径 · 单位见表</span></span>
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
        <div class="exhibit-head with-rule">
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
