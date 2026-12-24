# Page Layouts (跨风格整页版式原型库)

> 本文件定义 **1280×720px 画布的整页空间骨架**，与 `references/styles/*.md`（视觉皮肤、色板、字阶、禁忌）和 `references/components/*.md`（局部信息逻辑组件）正交解耦。
> **选型原则**：版式服务于**内容表达与论证清晰度**；需要跨页平行对比时可保持版式一致，其余场景避免全篇机械套用同一双栏模板。所有色值走当前风格的 `:root` 变量。

---

## 1. 版式总览与适用路由

| 代号 | 版式名称 | 空间结构 | 适用内容场景 | 风格适配提示 |
| :--- | :--- | :--- | :--- | :--- |
| **L1** | **全出血封面 / 章节过渡页** | `.slide.cover { padding: 0 }` 或深色/底图贴边铺满 | 封面、章节转折、高管总宣言、封底致谢 | 通用；`Modern Tech (Dark)` / `Business` 深色封面可作主视觉页 |
| **L2** | **左右分栏半出血对比** (`Split-Bleed`) | `1.85fr / 1fr` 或 `1fr / 1.85fr`；一侧纯白、另一侧深墨或浅灰贴边出血 | 左证据右强结论、左战略锚点右结构拆解、左图右深度解读 | `Business` / `Editorial` / `Modern Tech` 强推；建议占整份 Deck 15%–35% |
| **L3** | **顶部 KPI 指标带 + 双栏证据** | 上 4 列指标带（可选竖发丝分隔）+ 下 60/40 左表/图右解读 | 经营总览、核心诊断、季度复盘 | 商业汇报、SaaS、行研报告首选 |
| **L4** | **非对称主图 + 右侧论点** (`62/38`) 或**通栏小多图** | 左 62% 放置核心图表/矩阵，右 38% 放 2–3 条洞察；或多组同步指标拆为 2–3 个竖发丝分隔的通栏小多图 | 利润桥接、趋势利差、跨期对照、组合矩阵 | 咨询与数据叙事核心版式；严禁给图套封闭外框 |
| **L5** | **三支柱 / 多柱并列架构** | 3 列等宽，每列含短顶标 + 量化锚点 + 结构化要点；Business 风格用列间发丝分隔，亦可用双色战略框架块 | 三大战略支柱、客群分层、能力体系 | 通用；底部自带收口时无需叠加 `.takeaway-bar` |
| **L6** | **双层路线图 + 治理护栏** | 上方通栏阶段里程碑表（可配 Harvey Balls 就绪度），下方 3 列风控/激励护栏 | 落地计划、项目推进、投委会门禁 | 紧凑排布，严禁用 `space-between` 在中部扯出断层 |
| **L7** | **不对称 Bento 英雄卡** | 1 张占主区 50% 以上面积的英雄卡 + 2–4 张错落辅卡 | 产品亮点、多维能力展示、AI 实验成果 | 仅用于允许卡片的风格（`Modern Tech` / `Sketch` / `Sakura`）；`Business` / `Editorial` 禁用 |
| **L8** | **画廊 / 杂志 60/40 叙事** | 大留白、60% 核心视觉或大引语 + 40% 精炼正文 | 品牌叙事、ESG 故事、设计评审 | `Editorial` / `Modern Tech` 首选 |

---

## 2. 关键版式 CSS 骨架契约

### 2.1 L2 左右分栏半出血（Split-Bleed）
覆盖 `.slide { padding: 0; gap: 0; display: grid; }`，两侧各自保留安全内边距，**且左右底部脚注与页码严格对齐同一水平基线（均 `padding-bottom: 36px`）**：

```css
.slide.split-bleed { padding: 0; gap: 0; display: grid; }
.slide.split-bleed.bleed-right { grid-template-columns: 1.85fr 1fr; }
.slide.split-bleed.bleed-left  { grid-template-columns: 1fr 1.85fr; }

.bleed-pane-light {
  background: var(--bg-base);
  padding: 46px 48px 36px 64px;
  display: flex; flex-direction: column; gap: 18px; min-width: 0; min-height: 0;
}
.slide.split-bleed.bleed-left .bleed-pane-light { padding: 46px 64px 36px 48px; }

.bleed-pane-dark {
  background: var(--primary); color: #FFFFFF;
  padding: 46px 52px 36px 44px;
  display: flex; flex-direction: column; gap: 18px; min-width: 0; min-height: 0;
}
.bleed-pane-tinted {
  background: var(--table-header, var(--bg-surface)); color: var(--text-main);
  border-left: 1px solid var(--grid-line);
  padding: 46px 52px 36px 44px;
  display: flex; flex-direction: column; gap: 18px; min-width: 0; min-height: 0;
}
.bleed-pane-dark .slide-footer {
  border-top-color: rgba(255,255,255,0.14); color: rgba(255,255,255,0.56);
}
```
- **平衡纪律**：
  - `bleed-right` 中左侧 Action Title 宜控制在 18–22 字（1–2 行，字号 `25px–28px`），避免末行落单字或挤压主区。
  - `bleed-left` 中右侧白区宜采用双层结构或配底部轻量结论条，与左侧全高深色锚板保持垂直重心均衡。
  - 深色出血栏内大数字统一用纯白 `#FFFFFF`，仅用 `--accent-light` 点亮小标或顶条。
  - **页码唯一性**：左右分栏半出血页中，页码只出现在最右侧栏底角，左侧栏底角仅保留数据来源与口径，严禁双栏重复出现页码。

### 2.2 L3 顶部 KPI 指标带 + 双栏证据
```css
.kpi-strip {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;
  padding-bottom: 16px; border-bottom: 1px solid var(--grid-line);
}
.kpi-strip > div:not(:first-child) {
  border-left: 1px solid var(--grid-line); padding-left: 22px;
}
.split-body {
  flex: 1; min-height: 0; display: grid;
  grid-template-columns: 1.3fr 0.78fr; gap: 44px; align-items: start;
}
```

### 2.3 L4 / L5 / L6 通用防空洞原则
- **垂直重心**：`.slide-main` 必须声明 `min-height: 0`；内容自然排布为主，严禁在单页中部用 `justify-content: space-between` 拉出大面积断层。
- **底部结论条节奏**：选择性在 50%–65% 的数据/诊断页底部配置轻量结论条（如 `.takeaway-bar`）收口，不必机械出现在每一页。
- **封面断行洁癖**：大号封面主标题（`≥ 38px`）避免在双字词中间生硬断行，必要时微调 `max-width` 或用 `<br>` 精准断句。

### 2.4 内容密度与正文字号联动
风格 CSS 中的 `p, li` 字号是**常规密度基准值**而非固定上限，应随版式与内容量在风格区间内自然缩放（仅受全局 `≥ 12px` 下限约束）：
- **高密度页（L3 多表/多指标、L6 路线图与治理矩阵）**：取风格基准下限（如 `13.5px–14px`，表格单元格 `12.5px–13.5px`），保证信息完整不截断。
- **常规密度页（L4 62/38 图表+3 条洞察、L5 三支柱、常规 L7 Bento）**：取风格基准值（如 `14.5px–16px`，行高 `1.55–1.65`）。
- **低密度 / 疏朗页（L1 过渡宣言、L2 精炼结论侧栏、L8 杂志 60/40、2 栏大观点页）**：主动将正文与导语放大至 `16px–20px`（行高 `1.55–1.75`），让文字本身撑起视觉权重，杜绝 13.5px 小字漂浮在大片留白中。
- **一致性纪律**：同一页内平级正文/列表字号保持一致；整套 Deck 中相同密度档位的页面尽量沿用同一字号档，不逐页随意跳变。
