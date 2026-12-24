# Style: Modern Tech (Apple × Linear × Dieter Rams × Nordic 双模态现代风格)

> 合并原 `Executive Dark`、`Product Launch` 与 `Soft Structure`，构建原生支持 **Light / Dark 双模态**、**多画布色温 × 多焦点色** 与 **中英双语高水准排版** 的现代演示体系。

## 1. 风格定位与融合谱系
适用于科技新品发布、Keynote 演讲、现代 SaaS / AI 产品介绍、工业与硬件设计评审、消费/品牌/ESG 叙事及高管战略汇报。以同一套精密现代骨架，通过「画布色温 × 焦点色」平滑覆盖四种相近但温度各异的现代美学：
- **Apple Keynote 空间张力**：极简大留白、紧字距双色调标题（主词亮 × 副词淡）、16px 圆角 Bento 模块网格。
- **Linear 精密数字秩序**：深曜石基底、1px 半透明发丝边框 + 顶部 1px 镜面高光（Specular Rim）、`tabular-nums` 等宽数字与高可读灰阶。
- **Dieter Rams 功能克制（Warm Industrial）**：*Less, but better*——暖炭黑/暖浅灰基底、**零多余装饰光斑**、95% 中性色 + 5% 高饱和功能色点（如信号橙）精准标记关键指标与状态。
- **Nordic Warm / Livat 北欧暖调**：自然采光般的暖石膏浅底（`#F6F4EF`）托起纯白面板、鼠尾草绿/暖陶土点缀与松弛留白；**启用北欧暖调时自动弱化代码感等宽眉标**，保持亲和人本气质。

## 2. 正交色彩系统：画布色温 × 焦点色

### 2.1 画布基底预设（5 选 1，或 Dark + Light 双模态混排）
默认推荐 **Dark · Obsidian** 与 **Light · Apple Cool**；按行业与受众可切换另外 3 套色温基底：

```css
/* ===== Light 默认：Apple Cool（冷雪花灰，科技/SaaS/产品） ===== */
:root {
  --primary: #1D1D1F; --text-main: #3A3A3C; --text-light: #6E6E73;
  --bg-base: #F5F5F7; --bg-surface: #FFFFFF; --bg-surface-2: #ECEEF2;
  --border: rgba(0, 0, 0, 0.08); --specular: rgba(255, 255, 255, 0.9);
  --grid-line: rgba(0, 0, 0, 0.07);
  --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.03), 0 12px 28px -12px rgba(0, 0, 0, 0.07);
  --data-pos: #059669; --data-neg: #DC2626;
}

/* ===== Light 变体：Nordic Warm（Livat 北欧暖石膏白，消费/空间/人文/ESG） ===== */
/* :root {
  --primary: #1C1917; --text-main: #44403C; --text-light: #78716C;
  --bg-base: #F6F4EF; --bg-surface: #FFFFFF; --bg-surface-2: #EDE9E0;
  --border: rgba(28, 25, 23, 0.08); --specular: rgba(255, 255, 255, 0.95);
  --grid-line: rgba(28, 25, 23, 0.07);
  --card-shadow: 0 1px 2px rgba(28, 25, 23, 0.03), 0 12px 28px -12px rgba(28, 25, 23, 0.06);
  --data-pos: #3F6F62; --data-neg: #C2410C;
} */

/* ===== Dark 默认：Obsidian（Linear 深曜石黑，发布会/高管/AI 产品） ===== */
/* :root {
  --primary: #F7F8F8; --text-main: #D0D6E0; --text-light: #8A8F98;
  --bg-base: #08090A; --bg-surface: #111215; --bg-surface-2: #181A1F;
  --border: rgba(255, 255, 255, 0.09); --specular: rgba(255, 255, 255, 0.10);
  --grid-line: rgba(255, 255, 255, 0.08);
  --card-shadow: inset 0 1px 0 var(--specular), 0 16px 36px -18px rgba(0, 0, 0, 0.7);
  --data-pos: #34D399; --data-neg: #F87171;
} */

/* ===== Dark 变体 A：Midnight Slate（深海冷蓝黑，云平台/数据/董事会） ===== */
/* :root {
  --primary: #F8FAFC; --text-main: #CBD5E1; --text-light: #94A3B8;
  --bg-base: #0B101B; --bg-surface: #131B2E; --bg-surface-2: #1B253D;
  --border: rgba(255, 255, 255, 0.09); --specular: rgba(255, 255, 255, 0.10);
  --grid-line: rgba(255, 255, 255, 0.08);
  --card-shadow: inset 0 1px 0 var(--specular), 0 16px 36px -18px rgba(2, 6, 23, 0.75);
  --data-pos: #34D399; --data-neg: #F87171;
} */

/* ===== Dark 变体 B：Rams Charcoal（拉姆斯暖炭黑，工业/硬件/极简设计） ===== */
/* :root {
  --primary: #F5F3EF; --text-main: #D6D3CD; --text-light: #9A958C;
  --bg-base: #141312; --bg-surface: #1E1D1B; --bg-surface-2: #272522;
  --border: rgba(245, 243, 239, 0.09); --specular: rgba(245, 243, 239, 0.08);
  --grid-line: rgba(245, 243, 239, 0.08);
  --card-shadow: inset 0 1px 0 var(--specular), 0 14px 32px -16px rgba(0, 0, 0, 0.6);
  --data-pos: #4ADE80; --data-neg: #FB7185;
} */
```

### 2.2 焦点色预设（单套 Deck 只选 1 组，同步替换全部 5 个 `--accent*` 变量）
| 预设名称 | 最佳画布搭配 | Light (`--accent` / `--accent-soft` / `--accent-border`) | Dark (`--accent` / `--accent-light` / `--accent-soft` / `--accent-border` / `--accent-glow`) |
| :--- | :--- | :--- | :--- |
| **Apple Pro Blue**（默认） | Apple Cool / Obsidian | `#0071E3` / `rgba(0,113,227,0.08)` / `rgba(0,113,227,0.22)` | `#2997FF` / `#7CC4FF` / `rgba(41,151,255,0.13)` / `rgba(41,151,255,0.24)` / `rgba(41,151,255,0.14)` |
| **Linear Indigo** | Apple Cool / Obsidian / Midnight | `#5E6AD2` / `rgba(94,106,210,0.08)` / `rgba(94,106,210,0.24)` | `#7B85E8` / `#A5AEFF` / `rgba(123,133,232,0.14)` / `rgba(123,133,232,0.26)` / `rgba(123,133,232,0.15)` |
| **Rams Signal Orange** | Rams Charcoal / Nordic Warm | `#EA580C` / `rgba(234,88,12,0.08)` / `rgba(234,88,12,0.24)` | `#FB923C` / `#FDBA74` / `rgba(251,146,60,0.13)` / `rgba(251,146,60,0.26)` / `rgba(251,146,60,0.06)` |
| **Nordic Sage** | Nordic Warm / Rams Charcoal | `#3F6F62` / `rgba(63,111,98,0.09)` / `rgba(63,111,98,0.24)` | `#6EE7B7` / `#A7F3D0` / `rgba(110,231,183,0.12)` / `rgba(110,231,183,0.24)` / `rgba(110,231,183,0.10)` |
| **Studio Emerald** | Apple Cool / Obsidian / Midnight | `#059669` / `rgba(5,150,105,0.08)` / `rgba(5,150,105,0.24)` | `#34D399` / `#6EE7B7` / `rgba(52,211,153,0.13)` / `rgba(52,211,153,0.24)` / `rgba(52,211,153,0.13)` |
| **Warm Amber** | Midnight / Rams Charcoal / Nordic | `#B45309` / `rgba(180,83,9,0.08)` / `rgba(180,83,9,0.24)` | `#F59E0B` / `#FCD34D` / `rgba(245,158,11,0.13)` / `rgba(245,158,11,0.26)` / `rgba(245,158,11,0.10)` |

### 2.3 色温风格边界法则（防止混搭割裂）
- **Obsidian / Midnight / Apple Cool（Apple × Linear 科技风）**：允许使用极微弱顶部舞台光（`.dark-stage`）与精炼的等宽技术标（`01 / SYNC ENGINE`）。
- **Rams Charcoal（Dieter Rams 暖工业风）**：**禁止彩色霓虹舞台光斑**（`--accent-glow` 压低至 `≤ 0.06` 或不加 `.dark-stage`）；大面积保持暖炭黑 + 暖灰，仅用 `Signal Orange` 标记最关键的 1–2 个指标、状态点或刻度线。
- **Nordic Warm（Livat 北欧暖调）**：**禁用** Linear 式全大写等宽代码眉标（如 `01 / ENGINE`、`SLA VERIFIED`）与冷蓝硬光；改用自然语言短标（如 `Spatial Experience` / `空间体验`）与宽阔柔和留白，卡片阴影更轻柔。

## 3. 中英双语排版系统（Bilingual Typography）

### 3.1 英文字体选型与本地优先策略
按当前选用的画布气质选择对应字体栈（西文字体前置、中文自动回落至 `PingFang SC` / `Hiragino Sans GB`，保证中英混排时数字与英文保持顶级西文字形）：
- **Apple / Linear 默认栈（冷调科技）**：本机无 `Inter` 时可引入已授权开源 Google Font `Inter`（离线自动无缝回落至 macOS 原生 `SF Pro Display`）：
  ```html
  <!-- 仅在线可用且本机未装 Inter 时加载；离线自动回落至 SF Pro Display -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  ```
  ```css
  :root {
    --font-family: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", sans-serif;
    --font-mono: "SF Mono", ui-monospace, "JetBrains Mono", "JetBrains Mono NL", Menlo, monospace;
  }
  .slide { font-feature-settings: "cv02", "cv03", "cv04", "cv11"; -webkit-font-smoothing: antialiased; }
  ```
- **Dieter Rams 暖工业栈（本地零外链）**：直接使用瑞士新无衬线经典 `Helvetica Neue`：
  ```css
  --font-family: "Helvetica Neue", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif;
  ```
- **Nordic Warm / Livat 北欧暖调栈（本地优先 `Avenir Next`）**：几何人文无衬线，圆润亲和（macOS 原生自带全字重 `Avenir Next`，也可按需引入开源 `Plus Jakarta Sans`）：
  ```css
  --font-family: "Avenir Next", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif;
  ```

### 3.2 中英字阶与行高差异化微调
英文演示文稿组装后务必将 `<html>` 设为 `lang="en"`，中文/双语保持 `lang="zh-CN"`。

```css
.slide {
  font-family: var(--font-family);
  background: var(--bg-base); color: var(--text-main);
  padding: 46px 56px 34px; gap: 20px;
}
h1 {
  margin: 0; font-size: 32px; font-weight: 600;
  letter-spacing: -0.025em; line-height: 1.16; color: var(--primary);
  text-wrap: balance;
}
html[lang="en"] h1 { letter-spacing: -0.03em; line-height: 1.12; }
h1 .muted, .hero-title .muted { color: var(--text-light); font-weight: 500; }
h2 { margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.015em; color: var(--primary); line-height: 1.3; }
p, li { font-size: 15.5px; line-height: 1.62; color: var(--text-main); margin: 0; }
html[lang="en"] p, html[lang="en"] li { line-height: 1.52; letter-spacing: -0.008em; }
/* 密度自适应：高密表/多指标 14px ｜ 常规卡片/论述 15–16px ｜ 疏朗 Keynote/大观点页 17–20px */
.lead { margin-top: 8px; font-size: 15.5px; line-height: 1.55; color: var(--text-light); max-width: 780px; }
.kpi-num { font-variant-numeric: tabular-nums; font-weight: 600; letter-spacing: -0.035em; line-height: 1.02; color: var(--primary); }
.slide-footer {
  flex: 0 0 auto; display: flex; justify-content: space-between; align-items: center;
  font-size: 12px; color: var(--text-light);
}
```

| 层级 | 中文 / 双语推荐 | 纯英文推荐 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **Keynote 巨幅标题** | `52–66px` / `600` / `-0.025em` / 行高 `1.10` | `58–74px` / `600` / `-0.038em` / 行高 `1.04` | 封面主宣言、产品发布卖点、章节转折 |
| **Hero 核心指标** | `44–64px` / `600` / `tabular-nums` | `48–68px` / `600` / `tabular-nums` | Bento 英雄卡核心数字、高管关键成果 |
| **常规页主标题** | `28–34px` / `600` / `-0.025em` | `30–36px` / `600` / `-0.03em` | 内容页结论标题（双色调突出核心短语） |
| **正文与洞察** | `15.5px` 基准，行高 `1.62` | `15.5px` 基准，行高 `1.52` | 按信息密度在 `14px–20px` 间自主调节 |
| **技术标签与脚注** | `12px`（严格 ≥ 12px） | `12px`（`0.04em` 适度字距，严格 ≥ 12px） | 页码、数据口径、版本标签 |

## 4. 版式偏好与空间节奏
整页通用骨架见 [references/layouts.md](../layouts.md)。按内容类型在三种经典叙事形态间切换，**严禁把整页每个区块都套进同款圆角边框（Anti-Box-Fatigue）**：
- **Keynote 震撼页（L1 全出血 / L8 60/40 极简对照）**：单页 1 个巨幅双色调标题 + 1 句精炼副标 + 下半画布 **底部 3 列极简规格发丝带**（`.cover-specs`）锚定重心；避免在角落放孤立的无语义装饰圆圈。
- **Bento 模块展台（L7 不对称 Bento 网格，Light 与 Dark 皆适用）**：每页 **3–5 张** 错落卡片（1 张跨行大英雄卡占 42%–52% 面积 + 2–4 张辅卡）。
  - **英雄卡防空洞法则**：跨行英雄卡中部**必须**放入 1 个轻量内联微视觉（延迟对比条、迷你趋势火花线 Sparkline 或节点链路示意），禁止用 `space-between` 拉出空心空白。
  - **辅卡紧凑重心**：自然居中或紧凑纵向流，不强行拉伸留空。
- **高管与工程精密页（L2 Split-Bleed / L3 KPI 带 + 表面表格 / L4 62/38 图表 + 洞察 / L6 路线图）**：
  - **Light 数据表防空底**：顶部 4 列 KPI 带开放排布在底色画布上（仅 **1 个**焦点指标用 `var(--accent)`）；下方表格装入单一纯白圆角 `.surface-panel` 且保持 `flex: 0 0 auto` 紧贴内容，严禁强设 `flex: 1` 拉出底部纯白空板。
  - **Dark 路线图垂直重心法则**：上方 5 阶段时间轴开放排布（**多行说明一律左对齐**）；中段 3 列支柱用轻量 `.bento-card`（带 `01 / 02 / 03` 序号）撑起中腰重心；底部收官宣言用开放无框双色调大字 + 顶部 1px 发丝线收口。
  - **Split-Bleed 深色侧栏重心**：顶部焦点小标 + 结论标题 + Hero 大数 → 中部 2–3 条精炼论据 → 底部 2×2 发丝规格块，避免下半截空黑断层。

## 5. 标志性组件与图表/架构工艺

### 5.1 核心容器与微组件
```css
.bento-card {
  background: var(--bg-surface); border: 1px solid var(--border);
  border-radius: 16px; box-shadow: var(--card-shadow);
  padding: 24px 26px; display: flex; flex-direction: column; gap: 14px; min-height: 0;
}
.bento-card.accent-tint {
  background: linear-gradient(160deg, var(--accent-soft) 0%, var(--bg-surface) 62%);
}
.surface-panel {
  flex: 0 0 auto; background: var(--bg-surface); border: 1px solid var(--border);
  border-radius: 16px; box-shadow: var(--card-shadow); padding: 18px 24px;
}
/* 仅限 Obsidian / Midnight 封面使用；Rams Charcoal / Nordic Warm 不加此光斑 */
.slide.dark-stage::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 0;
  background: radial-gradient(ellipse 70% 42% at 50% -8%, var(--accent-glow), transparent 70%);
}
.cover-specs {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px;
  padding-top: 20px; border-top: 1px solid var(--grid-line);
}
.cover-specs .spec-k { font-family: var(--font-mono); font-size: 12px; color: var(--text-light); margin-bottom: 6px; }
.cover-specs .spec-v { font-size: 15px; font-weight: 500; color: var(--primary); }
.pill {
  display: inline-flex; align-items: center; gap: 6px; width: fit-content;
  padding: 4px 11px; border-radius: 999px; background: var(--accent-soft); color: var(--accent);
  border: 1px solid var(--accent-border); font-size: 12px; font-weight: 500; letter-spacing: 0.02em;
}
.status-badge { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); display: inline-block; flex: 0 0 auto; }
.status-dot.pos { background: var(--data-pos); }
.status-dot.neg { background: var(--data-neg); }

table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th { text-align: left; padding: 11px 14px; font-size: 12.5px; font-weight: 600; color: var(--text-light); border-bottom: 1px solid var(--border); }
td { padding: 13px 14px; font-size: 13.5px; line-height: 1.45; color: var(--text-main); border-bottom: 1px solid var(--grid-line); }
tr:last-child td { border-bottom: none; }
th.num, td.num { text-align: right; }
th.status-col, td.status-col { padding-left: 24px; }
tr.highlight td { color: var(--primary); font-weight: 600; background: var(--accent-soft); }
tr.highlight td .status-pos { color: var(--data-pos); }
```

### 5.2 图表与架构图工艺
- **趋势/对比折线图（内联 SVG）**：主线 `2.5px` 实线（`var(--accent)`）+ 曲线下方极轻纵向渐变填充（`var(--accent)` 15% → 0%），对照基线 `1.5px` 虚线；在峰值最大差值处用细竖虚线 + 简洁徽标直接标出差值（如 `-78%`）。
- **系统分层架构图（内联 SVG + HTML 节点）**：必须用 1 个浅态虚线焦点框（`background: var(--accent-soft); border: 1px dashed var(--accent-border); border-radius: 14px; padding: 14px 16px`）突出核心边界；**左侧层名标签放在虚线框外侧左列**，严禁文字贴压虚线边缘。

## 6. 严格禁忌
- ❌ **严禁廉价 AI 暗黑风**：禁止 `#000000` 纯黑底、禁止紫粉/赛博霓虹渐变文字、禁止强发光阴影。
- ❌ **严禁 `border-left` 彩条**与多层嵌套边框。
- ❌ **严禁信息过载、空心拉伸或空底白板**：跨行英雄卡必含微视觉；`.surface-panel` 不强拉空底；多行说明一律左对齐。
- ❌ **严禁硬编码焦点色残留**：切换焦点色预设时，舞台光、胶囊、虚线框与折线渐变必须全走 `--accent*` 变量。
- ❌ **严禁混搭割裂**：`Nordic Warm` 不放终端代码风眉标；`Rams Charcoal` 不加高饱和彩色光斑。
- ❌ **严禁泄露风格内部术语**：正文中不出现 `Modern Tech`、`Light/Dark Mode`、`System Diagram`、`Product Launch`、`Bento Edition` 等元标签；不用 Emoji 代替 1.5px 描边内联 SVG 图标。

## 7. 标准参考页

### 示例 1：English · Dark Rams Charcoal + Signal Orange（Keynote 封面）
```html
<!-- 使用 Rams Charcoal 画布 + Rams Signal Orange 焦点色 + Helvetica Neue 字体栈，无彩色舞台光斑 -->
<div class="slide cover" style="padding:56px 72px 36px; justify-content:space-between;">
  <header class="slide-header" style="display:flex; justify-content:space-between; align-items:center;">
    <span class="pill"><span class="status-dot"></span>FIELD SERIES 02 · ACOUSTIC SYSTEM</span>
    <span style="font-family:var(--font-mono); font-size:12px; color:var(--text-light);">INDUSTRIAL DESIGN REVIEW</span>
  </header>
  <main class="slide-main" style="display:flex; flex-direction:column; justify-content:center; gap:24px;">
    <h1 class="hero-title" style="font-size:68px; line-height:1.04; letter-spacing:-0.038em; max-width:920px;">
      Less, but better.<br><span class="muted">Engineered for decades of quiet clarity.</span>
    </h1>
    <p style="font-size:19px; line-height:1.5; color:var(--text-light); max-width:600px;">
      Milled anodized aluminum, tactile rotary damping, and zero visual noise—every millimeter serves acoustic fidelity.
    </p>
  </main>
  <div style="display:flex; flex-direction:column; gap:20px;">
    <section class="cover-specs">
      <div><div class="spec-k">01 / ENCLOSURE</div><div class="spec-v">4.2 mm Bead-Blasted Aluminum</div></div>
      <div><div class="spec-k">02 / DISTORTION</div><div class="spec-v">0.004% THD at Reference Output</div></div>
      <div><div class="spec-k">03 / SERVICEABILITY</div><div class="spec-v">100% Modular · Zero Adhesive</div></div>
    </section>
    <footer class="slide-footer">
      <span>Braun-Inspired Hardware Lab · Munich &amp; Shanghai</span>
      <span style="font-family:var(--font-mono);">01 / 06</span>
    </footer>
  </div>
</div>
```

### 示例 2：Bilingual · Light Nordic Warm + Nordic Sage（Livat 亲和 Bento 页）
```html
<!-- 使用 Nordic Warm 画布 + Nordic Sage 焦点色 + Avenir Next 字体栈，无代码感等宽眉标 -->
<div class="slide">
  <header class="slide-header">
    <h1>让商业空间回归自然光，<span class="muted">A calmer everyday rhythm</span></h1>
    <p class="lead">以北欧低能耗采光与模块化社区中庭为核心，在提升停留时长的同时显著降低建筑运营碳排。</p>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1.18fr 1fr 1fr; grid-template-rows:1fr 1fr; gap:16px;">
    <section class="bento-card accent-tint" style="grid-row:1 / 3; justify-content:space-between;">
      <div style="display:flex; flex-direction:column; gap:10px;">
        <span class="pill">自然采光与能耗</span>
        <h2 style="font-size:22px;">昼光自适应天窗系统</h2>
        <p style="font-size:15px; color:var(--text-light);">根据季节日照角度动态调节漫射百叶，全天保持柔和自然光感。</p>
      </div>
      <div style="background:rgba(255,255,255,0.78); border:1px solid var(--border); border-radius:12px; padding:14px 16px; display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-light);">
          <span>日间人工照明能耗对比</span><span style="color:var(--accent); font-weight:600;">-46%</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;"><span style="color:var(--primary); font-weight:600;">新中庭方案</span><span style="color:var(--accent); font-weight:600;">34 kWh/m²</span></div>
            <div style="height:6px; background:var(--bg-surface-2); border-radius:999px; overflow:hidden;"><div style="width:54%; height:100%; background:var(--accent); border-radius:999px;"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;"><span style="color:var(--text-light);">传统购物中心均值</span><span style="color:var(--text-light);">63 kWh/m²</span></div>
            <div style="height:6px; background:var(--bg-surface-2); border-radius:999px; overflow:hidden;"><div style="width:100%; height:100%; background:rgba(120,113,108,0.32); border-radius:999px;"></div></div>
          </div>
        </div>
      </div>
      <div>
        <div class="kpi-num" style="font-size:54px; color:var(--accent);">46<span style="font-size:20px; font-weight:500; color:var(--text-light); margin-left:3px;">%</span></div>
        <div style="font-size:13px; color:var(--text-light); margin-top:4px;">年均照明碳排下降 · 模拟运营口径</div>
      </div>
    </section>
    <section class="bento-card" style="justify-content:center; gap:12px;">
      <div style="font-size:13px; font-weight:600; color:var(--text-light);">社区停留时长</div>
      <div class="kpi-num" style="font-size:44px;">2.4<span style="font-size:16px; color:var(--text-light); margin-left:4px;">hrs</span></div>
      <p style="font-size:14.5px; color:var(--text-light);">家庭与亲子客群周末平均停留提升</p>
    </section>
    <section class="bento-card" style="justify-content:center; gap:12px;">
      <div style="font-size:13px; font-weight:600; color:var(--text-light);">再生建材占比</div>
      <div class="kpi-num" style="font-size:44px;">68<span style="font-size:16px; color:var(--text-light); margin-left:2px;">%</span></div>
      <p style="font-size:14.5px; color:var(--text-light);">FSC 认证桦木与循环水磨石饰面</p>
    </section>
    <section class="bento-card" style="grid-column:2 / 4; justify-content:center; gap:12px;">
      <div style="display:flex; justify-content:space-between; align-items:baseline;">
        <h2>以人为本的无障碍动线</h2>
        <span class="status-badge" style="color:var(--data-pos);"><span class="status-dot pos"></span>WELL 金级预认证</span>
      </div>
      <p style="font-size:15px; color:var(--text-light); max-width:600px;">
        取消视觉噪音密集的悬吊灯箱，以自然木质导视与柔和地面光线串联零售、市集与公共阅读角。
      </p>
    </section>
  </main>
  <footer class="slide-footer">
    <span>Nordic Urban Living · 空间设计提案</span>
    <span>02 / 06</span>
  </footer>
</div>
```
