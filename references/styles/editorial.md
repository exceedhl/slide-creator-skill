# Style: Editorial (现代杂志与瑞士网格出版风)

> 合并原 `Swiss Editorial` 与 `Editorial Luxury` 为单一纯粹的出版级风格，融合 **瑞士国际主义的不对称网格秩序** 与 **现代独立杂志（*Monocle / Kinfolk / Wallpaper\**）的衬线编辑美学**，不设子模式。

## 1. 风格定位与视觉哲学
适用于高端品牌叙事、设计评审、建筑与空间提案、ESG/年度文化报告、创意策略与思想领导力演讲。核心坚持四条出版级原则：
- **不对称的理性秩序（Asymmetric Poise）**：拒绝四平八稳的对称卡片墙。善用 **60/40 或 62/38 不对称分栏**、大面积呼吸留白与左右半出血（`Split-Bleed`），让一侧承载视觉重量、另一侧保持克制留白。
- **巨幅衬线展示 × 精密无衬线正文**：大标题采用高辨识度经典衬线（`Playfair Display / Baskerville / Source Han Serif CN / Songti SC`），尺寸可放大至 `54px–68px`，允许用**斜体衬线（`<em>`）或焦点油墨色**轻点关键词；正文、数据与图注则采用精密无衬线（`Inter / Helvetica Neue / PingFang SC`），刚柔并济。
- **微暖纸感与油墨克制**：采用介于冷白与暖米之间的印刷纸白（`#FAF8F4`）与炭墨黑（`#171717`），彻底告别廉价泛黄滤镜与厚重噪点；全场只选 **1 种油墨焦点色**（默认古铜金，可按题材换瑞士朱红或深松绿）。
- **零容器化与发丝结构线**：全场 `border-radius: 0`、`box-shadow: none`，绝不使用圆角卡片或彩色左竖条；所有层级仅靠字阶落差、留白比例与 `1px` 发丝结构线（`.hairline`）建立。

## 2. 色彩与字阶系统

### 2.1 统一纸墨色板（单套色板 + 3 选 1 焦点油墨）
```css
:root {
  --primary: #171717;                    /* 主墨黑：标题与强锚点 */
  --accent: #8B6914;                     /* 焦点油墨（默认：编辑古铜金） */
  --accent-light: #C6A454;               /* 暗底/校样角标高光色 */
  --accent-soft: rgba(139, 105, 20, 0.08);
  --bg-base: #FAF8F4;                    /* 印刷微暖纸白 */
  --bg-surface: #F2EFE9;                 /* 浅暖灰辅面（用于半出血浅栏/引用底） */
  --bg-dark: #161615;                    /* 深炭墨面（用于封面或 Split-Bleed 深栏） */
  --text-main: #2A2927;                  /* 正文墨灰 */
  --text-light: #6B6863;                 /* 副标、图注与页脚 */
  --grid-line: #DDD8CE;                  /* 1px 发丝结构线 */
  --font-serif: "Playfair Display", "Baskerville", "Georgia", "Source Han Serif CN", "Songti SC", serif;
  --font-sans: "Inter", "Helvetica Neue", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-family: var(--font-sans);
}
```

| 焦点油墨预设（单套 Deck 只选 1 组） | 适用题材 | `--accent` | `--accent-light` | `--accent-soft` |
| :--- | :--- | :--- | :--- | :--- |
| **Editorial Bronze（默认·古铜金）** | 品牌叙事、奢品、文化与年度刊物 | `#8B6914` | `#C6A454` | `rgba(139, 105, 20, 0.08)` |
| **Swiss Vermilion（瑞士朱红）** | 设计评审、创意提案、建筑与先锋展演 | `#D92B04` | `#F97316` | `rgba(217, 43, 4, 0.07)` |
| **Deep Pine（深松墨绿）** | ESG 报告、人文生态、可持续空间 | `#1F5C4A` | `#52A68C` | `rgba(31, 92, 74, 0.08)` |

### 2.2 中英双语排版与字阶规范
英文或中英双语展示页可按需引入开源 Google Font `Playfair Display`（离线自动无缝回落至 macOS 原生 `Baskerville` / `Source Han Serif CN` / `Songti SC`）：
```html
<!-- 仅在线可用时加载；离线自动回落至本地 Baskerville / Source Han Serif CN -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">
```
```css
.slide {
  font-family: var(--font-sans); background: var(--bg-base); color: var(--text-main);
  padding: 50px 64px 36px; gap: 20px;
}
h1 {
  font-family: var(--font-serif); font-size: 38px; font-weight: 600;
  letter-spacing: -0.02em; line-height: 1.18; margin: 0; color: var(--primary);
  text-wrap: balance;
}
html[lang="en"] h1 { letter-spacing: -0.025em; line-height: 1.10; }
h1 em, .display-title em { font-style: italic; font-weight: 500; color: var(--accent); }
h2 {
  font-family: var(--font-serif); font-size: 22px; font-weight: 600;
  letter-spacing: -0.015em; line-height: 1.28; margin: 0; color: var(--primary);
}
p, li { font-size: 16px; line-height: 1.72; color: var(--text-main); margin: 0; }
html[lang="en"] p, html[lang="en"] li { line-height: 1.62; }
/* 密度自适应：常规编辑页 15.5–16.5px ｜ 疏朗引语/图文页 17–19px ｜ 极少高密清单 14.5px */
.lead { margin-top: 10px; font-size: 16px; line-height: 1.6; color: var(--text-light); max-width: 680px; }
.kpi-num { font-family: var(--font-serif); font-variant-numeric: tabular-nums; font-weight: 500; letter-spacing: -0.03em; line-height: 1.02; color: var(--primary); }
.slide-footer {
  flex: 0 0 auto; display: flex; justify-content: space-between; align-items: center;
  padding-top: 12px; border-top: 1px solid var(--grid-line);
  font-size: 12px; color: var(--text-light); letter-spacing: 0.03em;
}
```

| 层级 | 中文 / 双语推荐 | 纯英文推荐 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **封面 / 宣言大字** | 衬线 `52–62px` / `600` / 行高 `1.14` | 衬线 `58–70px` / `500–600` / `-0.03em` / 行高 `1.04` | 封面主宣言、章节引语、核心观点页 |
| **常规页主标题 (`h1`)** | 衬线 `34–40px` / `600` / 行高 `1.20` | 衬线 `36–44px` / `500–600` / 行高 `1.12` | 杂志叙事主标题（可用 `<em>` 轻点关键词） |
| **杂志大数 / 年份** | 衬线 `48–68px` / `500` / `tabular-nums` | 衬线 `54–76px` / `500` / `tabular-nums` | 单页 1–2 个高叙事权重数字（非密表） |
| **引语 (`blockquote`)** | 衬线 `20–24px` / 行高 `1.55` | 衬线斜体 `22–26px` / 行高 `1.45` | 品牌金句、访谈摘录、设计主张 |
| **正文与图注** | 无衬线 `15.5–17.5px` / 行高 `1.72` | 无衬线 `15.5–17.5px` / 行高 `1.62` | 精炼段落与不对称分栏论述 |
| **眉标与页脚** | 无衬线 `12px` / `600` / `0.16em` | 无衬线 `12px` / `600` / `0.18em` | 章节眉标、校样编号、页码（严格 ≥ 12px） |

## 3. 版式偏好与空间节奏
整页骨架见 [references/layouts.md](../layouts.md)。本风格天生为**低至中等密度、高审美张力**而生：
- **L8 杂志 60/40 不对称分栏（核心首选）**：60% 放巨幅衬线标题、大引语或无框/校样框主视觉，40% 放精炼无衬线正文与 1px 发丝索引；一重一轻，绝不左右等宽平分。
- **L1 全出血封面 / 章节过渡页**：深炭墨 `#161615` 或微暖纸白 `#FAF8F4` 舞台。**纯文字封面严禁将标题压到画布最底端导致上半屏大面积空洞**，主内容区默认采用 `align-items: center` 居中偏上/黄金比例排布，右侧可配极简 1px 建筑比例发丝线或精炼导语。
- **L2 左右分栏半出血（`Split-Bleed`）**：极适合出版感对比——一侧微暖纸白 `#FAF8F4`，另一侧深炭墨 `#161615` 或浅暖灰 `#F2EFE9` 贴边铺满；深炭墨栏内大字用 `#FAF8F4`，仅以 `--accent-light` 点亮细线与眉标，并在底部放 1 组轻量规格/校样注脚防空黑断层。**左右两栏页脚严禁重复打印页码**（左栏只放来源/专题名，右栏放刊名与页码 `03 / 06`）。
- **L5 三栏编辑专栏（不带卡片边框）**：仅用顶部 1px 细线 + 衬线大序号（`01` / `02` / `03`）串联三大观点或原则；**每栏底部应配 1 条 1px 发丝分隔的具体锚点/尺度注脚**（或下方通栏配 1 条精炼编者结语），避免三栏在画布中段戛然而止留出大片空底。
- **克制使用数据**：若含指标对比，只放极简发丝表格（≤ 4 行）或 2–3 个巨幅衬线数字带，**禁用 L7 Bento 圆角卡片网格与密集多表**。右侧编者按/引语的顶部 `1px` 细线必须**紧贴文字上方**（`padding-top: 16px`），严禁把一根孤立黑线挂在空列顶部。

## 4. 标志性组件与视觉工艺
```css
/* 1. 出版细线眉标（18px 水平导引线 + 克制大写字母或章节编号） */
.eyebrow {
  display: inline-flex; align-items: center; gap: 12px; margin: 0 0 12px;
  font-size: 12px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
  color: var(--accent);
}
.eyebrow::before { content: ""; width: 20px; height: 1px; background: var(--accent); flex: 0 0 auto; }

/* 2. 瑞士极简 1px 发丝结构线与可选左栏竖排索引 */
.hairline { height: 1px; background: var(--grid-line); width: 100%; }
.hairline.strong { background: var(--primary); }
.side-index {
  writing-mode: vertical-rl; transform: rotate(180deg);
  font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--text-light); border-left: 1px solid var(--grid-line); padding-left: 10px;
  align-self: stretch; display: flex; justify-content: space-between;
}

/* 3. 印刷校样角标视觉容器（适合摄影图或纯 CSS/SVG 抽象几何版画） */
.proof-frame {
  position: relative; background: var(--bg-surface); overflow: hidden;
  border: 1px solid var(--grid-line);
}
.proof-frame::before, .proof-frame::after {
  content: ""; position: absolute; width: 18px; height: 18px; pointer-events: none; z-index: 2;
  border: 1px solid var(--accent-light);
}
.proof-frame::before { top: 10px; left: 10px; border-right: 0; border-bottom: 0; }
.proof-frame::after { right: 10px; bottom: 10px; border-left: 0; border-top: 0; }

/* 4. 杂志大引语（顶部细线收束，严禁用 border-left 粗彩条） */
.editorial-quote {
  padding-top: 18px; border-top: 1px solid var(--primary);
  font-family: var(--font-serif); font-size: 21px; line-height: 1.55; color: var(--primary);
}
```

## 5. 严格禁忌
- ❌ **严禁圆角、阴影与卡片方框病**：全场 `border-radius: 0`、`box-shadow: none`，禁用 Bento 卡片与封闭灰盒。
- ❌ **严禁 `border-left` 彩条与粗黑大边框**：引语和重点块仅用顶部 1px 细线或大字号拉开层级。
- ❌ **严禁粗野主义过度变形**：不使用 `900` 极粗全大写无衬线喊叫、不使用倾斜文字、不强加泛黄 `sepia` 或厚重噪点滤镜。
- ❌ **严禁孤立浮线、底端沉底与双页码**：禁止在空栏顶部挂一条脱离文字的孤立黑线；纯文字封面禁止压到最底端留出 > 55% 空白；Split-Bleed 左右两栏页脚禁止重复打印页码。
- ❌ **严禁高密度数据堆砌**：单页不塞入超过 4 行的复杂表格或密集列表；保持杂志级呼吸感与大留白。
- ❌ **严禁在正文中泄露风格代号**（如 `Editorial`、`Swiss`、`Luxury`、`Vol. IV` 无意义占位）与使用 Emoji。

## 6. 标准参考页

### 示例 1：深炭墨全出血封面（L1 · 衬线巨幅标题 × 瑞士网格底栏）
```html
<div class="slide cover" style="background:var(--bg-dark); color:#FAF8F4; padding:56px 68px 36px; justify-content:space-between;">
  <header class="slide-header" style="display:flex; justify-content:space-between; align-items:center;">
    <p class="eyebrow" style="margin:0; color:var(--accent-light);">ANNUAL MONOGRAPH · 2026</p>
    <span style="font-size:12px; letter-spacing:0.14em; color:rgba(250,248,244,0.52);">SHANGHAI · ZURICH</span>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1.55fr 0.75fr; gap:48px; align-items:center;">
    <h1 class="display-title" style="font-size:60px; line-height:1.12; color:#FAF8F4;">
      空间是凝固的<em style="color:var(--accent-light);">光影秩序</em>，<br>而非被填满的容器。
    </h1>
    <div style="border-top:1px solid rgba(250,248,244,0.22); padding-top:16px; align-self:center;">
      <p style="font-size:15.5px; line-height:1.68; color:rgba(250,248,244,0.74);">
        关于材料诚实、比例克制与低能耗建筑美学的年度设计提案。
      </p>
    </div>
  </main>
  <footer class="slide-footer" style="border-top-color:rgba(250,248,244,0.16); color:rgba(250,248,244,0.52);">
    <span>ATELIER KRONOS · 空间与品牌设计委员会</span>
    <span>01 / 06</span>
  </footer>
</div>
```

### 示例 2：微暖纸白 60/40 杂志不对称叙事页（L8 · 校样图框 × 引语论述）
```html
<div class="slide">
  <header class="slide-header">
    <p class="eyebrow">02 / MATERIAL HONESTY</p>
    <h1>让石材与原木保留<em>未被打磨的呼吸感</em></h1>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1.35fr 0.85fr; gap:48px; align-items:center;">
    <div style="display:flex; flex-direction:column; gap:24px;">
      <blockquote class="editorial-quote" style="margin:0;">
        “真正经得起十年注视的空间，从不依赖昂贵的表层装饰，而取决于光线穿过结构时的分寸。”
      </blockquote>
      <p style="font-size:16.5px; line-height:1.75;">
        本季展厅全面取消高反光烤漆与封闭吊顶，转而采用本地开采的哑光莱姆石与未经漂白的欧洲白橡木。所有接缝控制在 3mm 阴角内，让材质本身的纹理成为墙面的唯一语言。
      </p>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px; padding-top:16px; border-top:1px solid var(--grid-line);">
        <div>
          <div class="kpi-num" style="font-size:44px; color:var(--accent);">82<span style="font-size:16px; color:var(--text-light); margin-left:3px;">%</span></div>
          <div style="font-size:13px; color:var(--text-light); margin-top:4px;">可循环天然基材占比</div>
        </div>
        <div>
          <div class="kpi-num" style="font-size:44px;">3<span style="font-size:16px; color:var(--text-light); margin-left:4px;">mm</span></div>
          <div style="font-size:13px; color:var(--text-light); margin-top:4px;">全馆统一建筑阴角模数</div>
        </div>
      </div>
    </div>
    <figure class="proof-frame" style="height:100%; margin:0; display:flex; align-items:center; justify-content:center; padding:32px;">
      <svg viewBox="0 0 260 320" style="width:100%; height:100%; max-height:360px;">
        <rect x="24" y="24" width="212" height="272" fill="none" stroke="var(--grid-line)" stroke-width="1"/>
        <circle cx="130" cy="148" r="74" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
        <line x1="24" y1="222" x2="236" y2="222" stroke="var(--primary)" stroke-width="1"/>
        <text x="130" y="256" text-anchor="middle" font-size="11" letter-spacing="2" fill="var(--text-light)">PROPORTION · 60 / 40</text>
      </svg>
    </figure>
  </main>
  <footer class="slide-footer">
    <span>ATELIER KRONOS · 材料与光影专题</span>
    <span>02 / 06</span>
  </footer>
</div>
```
