# Style: Sakura Chroma (复古日系目录与色带印刷风)

## 1. 风格定位与视觉哲学
致敬 1970–80 年代日本音频硬件目录（Sony / Technics / TDK 磁带包装）与复古工业印刷手册。适用于独立品牌路演、消费电子/创意产品目录、潮玩与设计提案、年度创意复盘：
- **奶油印刷纸 × 细密网点底纹**：温润复古奶油纸底（`#F2E8CF`）叠印极浅咖啡墨点阵（opacity `0.32`），呈现胶印目录质感；全部文字与核心线条采用深焙咖啡墨（`#332014`），绝不使用冰冷纯黑或企业灰。
- **高饱和六色条带克制点睛**：红、粉、橙、黄、绿、蓝仅用于**顶部/边缘 1 条细彩虹色带（10–12px）**、小印章、索引标签或单个焦点数字色块；标题与正文始终回归深焙咖啡墨，避免彩虹文字杂烩。
- **压缩黑体展示 × 等宽技术规格**：英文大标用超窄压缩黑体（`Big Shoulders Display` / 本地 `DIN Condensed` / `Avenir Next Condensed`），中文标题用厚重无衬线（`PingFang SC` 700–800）配合合理行高（严禁中文用 `< 1.0` 行高导致重叠）；编号、型号与参数一律使用等宽字体（`JetBrains Mono` / `SF Mono`）。
- **直角硬边与实色硬投影**：全场严格 `border-radius: 0`、零模糊阴影；普通规格卡用 `1.5px solid var(--ink)` 干净平铺，核心焦点卡或印章叠加 `4px 4px 0 var(--ink)` 实色硬偏移投影，形成立体印刷层级。

## 2. 色彩与字阶系统

### 2.1 色板与本地优先双语字体栈
```html
<!-- 仅在线可用时加载开源展示字体；离线自动回落至 macOS 原生 DIN Condensed / Avenir Next Condensed / JetBrains Mono -->
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Albert+Sans:wght@400;600;700&display=swap" rel="stylesheet">
```
```css
:root {
  --ink: #332014;                /* 深焙咖啡墨：标题、边框、正文与硬投影 */
  --ink-light: #6E5644;          /* 次级说明与页脚 */
  --paper: #F2E8CF;              /* 奶油复古纸底 */
  --paper-bright: #FAF4E4;       /* 高亮卡片内纸面（与底纸拉开微弱层次） */
  --red: #DF3626;                /* 主印章与首要焦点红 */
  --pink: #E04384;
  --orange: #EB8A2B;
  --yellow: #EAB628;
  --green: #389643;
  --blue: #3680B8;
  --primary: var(--ink);
  --accent: var(--red);
  --bg-base: var(--paper);
  --bg-surface: var(--paper-bright);
  --text-main: var(--ink);
  --text-light: var(--ink-light);
  --grid-line: rgba(51, 32, 20, 0.22);
  --font-display: "Big Shoulders Display", "DIN Condensed", "Avenir Next Condensed", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-family: "Albert Sans", "Helvetica Neue", -apple-system, "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-mono: "JetBrains Mono", "JetBrains Mono NL", "SF Mono", ui-monospace, Menlo, monospace;
}
```

### 2.2 中英差异化排版与密度自适应字阶
```css
.slide {
  font-family: var(--font-family); background: var(--paper); color: var(--ink);
  padding: 40px 52px 32px; gap: 18px;
}
h1 {
  font-family: var(--font-display); font-weight: 800; color: var(--ink);
  font-size: 46px; line-height: 1.10; letter-spacing: -0.02em; margin: 0;
}
html[lang="en"] h1, .en-display {
  font-size: 72px; font-weight: 900; line-height: 0.90; letter-spacing: -0.025em; text-transform: uppercase;
}
h2 { font-family: var(--font-family); font-size: 19px; font-weight: 700; color: var(--ink); margin: 0; line-height: 1.28; }
p, li { font-size: 15px; line-height: 1.58; color: var(--ink); margin: 0; }
/* 密度自适应：高密参数表 13.5–14px ｜ 常规目录卡 15–16px ｜ 疏朗海报页 17–18px */
.kpi-num { font-family: var(--font-display); font-variant-numeric: tabular-nums; font-weight: 900; line-height: 0.96; color: var(--ink); }
.mono { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.04em; }
.slide-footer {
  flex: 0 0 auto; display: flex; justify-content: space-between; align-items: center;
  padding-top: 10px; border-top: 1.5px solid var(--ink);
  font-family: var(--font-mono); font-size: 12px; color: var(--ink-light);
}
```

| 层级 | 中文 / 双语推荐 | 纯英文展示推荐 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **封面巨幅标题** | `52–60px` / `800` / 行高 `1.08` | `78–92px` / `900` / 行高 `0.88` | 封面型号宣言、产品大名 |
| **常规页主标题 (`h1`)** | `40–48px` / `800` / 行高 `1.10` | `58–72px` / `900` / 行高 `0.90` | 章节目录主标（可配右上角 JIS 印章） |
| **核心数字 (`.kpi-num`)** | `46–64px` / `900` | `54–76px` / `900` | 性能参数、年份、售价/销量锚点 |
| **正文说明** | `15px` 基准（`13.5–18px` 自适应） | `15px` 基准（`13.5–18px` 自适应） | 产品特性与规格说明 |
| **等宽规格标与页脚** | `12px` 等宽（严格 ≥ 12px） | `12px` 等宽（严格 ≥ 12px） | `CAT. NO. 08`、`SPEC // 01`、页码 |

## 3. 版式偏好与空间节奏
整页骨架见 [references/layouts.md](../layouts.md)：
- **L1 海报式全出血封面**：顶部或左侧贴边一道 `12–16px` 彩虹色带，深焙墨巨幅型号标题 + 1 枚旋转 `-6deg` 的 JIS 印章 + 底部 3 列等宽规格条。
- **L7 不对称复古目录网格**：1 张带 `4px 4px 0 var(--ink)` 实色硬投影的主规格卡（内含复古内联 SVG 硬件/波形/刻度图解）+ 2–3 张平铺 `1.5px solid var(--ink)` 辅卡，形成主次分明的印刷层次。
- **L2 咖啡墨半出血对比（`Split-Bleed`）**：一侧奶油纸 `#F2E8CF` 规格拆解，另一侧深焙咖啡墨 `#332014` 贴边承载核心卖点与亮奶油/赤红色块大字（左右页脚严禁重复打印页码）。
- **L3/L4 参数对照与复古规格表**：表头用 `var(--ink)` 反白底（`color: var(--paper)`）+ 等宽右对齐数值，极具 80 年代日本器材说明书味道。

## 4. 标志性组件与视觉工艺
```css
/* 1. 胶印细网点纸纹（克制 0.30 透明度，不干扰正文阅读） */
.slide::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.30; z-index: 0;
  background-image: radial-gradient(circle at 1px 1px, rgba(51,32,20,0.22) 0.9px, transparent 1.5px);
  background-size: 5px 5px;
}

/* 2. 六色硬切彩虹色带（严禁羽化渐变，每页最多 1 条） */
.stripe {
  height: 12px; width: 100%; flex: 0 0 auto; position: relative; z-index: 1;
  background: linear-gradient(90deg,
    var(--red) 0 16.66%, var(--pink) 16.66% 33.33%, var(--orange) 33.33% 50%,
    var(--yellow) 50% 66.66%, var(--green) 66.66% 83.33%, var(--blue) 83.33% 100%);
}

/* 3. 目录规格卡片（普通卡平铺，焦点卡叠加实色硬投影） */
.card {
  background: var(--paper-bright); border: 1.5px solid var(--ink);
  border-radius: 0; box-shadow: none; padding: 18px 20px;
  display: flex; flex-direction: column; gap: 10px; min-height: 0;
}
.card.hero-card { box-shadow: 4px 4px 0 var(--ink); }

/* 4. 复古色块角标与 JIS 质检印章（全套 Deck 印章出现 1–2 次即可，勿每页滥用） */
.color-tag {
  display: inline-block; width: fit-content; padding: 3px 9px;
  background: var(--red); color: var(--paper-bright);
  font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: 0.05em;
}
.stamp {
  display: inline-grid; place-items: center; padding: 8px 14px;
  border: 2px solid var(--ink); background: var(--red); color: var(--paper-bright);
  font-family: var(--font-display); font-size: 26px; font-weight: 900; line-height: 1;
  box-shadow: 3px 3px 0 var(--ink); transform: rotate(-6deg);
}

/* 5. 日系器材说明书表格（深墨反白表头 + 1.5px 硬外框 + 细横线） */
table { width: 100%; border-collapse: collapse; border: 1.5px solid var(--ink); background: var(--paper-bright); font-variant-numeric: tabular-nums; }
th { background: var(--ink); color: var(--paper-bright); text-align: left; padding: 9px 14px; font-family: var(--font-mono); font-size: 12px; font-weight: 600; letter-spacing: 0.04em; }
td { padding: 10px 14px; font-size: 13.5px; border-bottom: 1px solid var(--grid-line); color: var(--ink); }
tr:last-child td { border-bottom: none; }
th.num, td.num { text-align: right; font-family: var(--font-mono); }
```

## 5. 严格禁忌
- ❌ **严禁模糊阴影与圆角**：全场 `border-radius: 0`，禁止 `blur > 0` 的投影。
- ❌ **严禁柔化渐变色与企业冷灰**：彩虹色带必须硬切分界，禁止柔光渐变背景与 `#F3F4F6` 类冷灰。
- ❌ **严禁中文使用 `< 1.0` 行高**：`line-height: 0.88–0.90` 仅限纯英文压缩大写展示标题，中文标题行高严格 `≥ 1.08`。
- ❌ **严禁色彩失控与印章泛滥**：同页卡片最多选用六色中的 2–3 种作小标签或色块；JIS 印章全套 Deck 仅在封面和关键规格页点缀 1–2 次。
- ❌ **严禁使用 Emoji 与泄露风格内部代号**（如 `Sakura Chroma`、`Retro Edition`）。

## 6. 标准参考页
```html
<div class="slide" style="padding-top:0;">
  <div class="stripe" style="margin:0 -52px; width:calc(100% + 104px);"></div>
  <header class="slide-header" style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:14px;">
    <div>
      <p class="mono" style="margin:0 0 6px; color:var(--red); font-weight:700;">SERIES 08 // PORTABLE CASSETTE DECK</p>
      <h1>石英直驱与模拟声学架构</h1>
    </div>
    <span class="stamp">JIS 90</span>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1.22fr 0.78fr; gap:20px;">
    <section class="card hero-card" style="justify-content:space-between;">
      <div style="display:flex; flex-direction:column; gap:10px;">
        <span class="color-tag" style="background:var(--blue);">01 // DIRECT DRIVE</span>
        <h2>双马达石英锁相环直驱机芯</h2>
        <p>取消橡胶皮带传动磨损，以无刷直驱飞轮将抖晃率锁死在母带级容差内，冷启动 0.4 秒即进入恒定走带速度。</p>
      </div>
      <!-- 复古内联 SVG 电平表微视觉 -->
      <div style="border:1.5px solid var(--ink); background:var(--paper); padding:12px 14px;">
        <div class="mono" style="display:flex; justify-content:space-between; margin-bottom:8px;"><span>ANALOG VU PEAK RESPONSE</span><span style="color:var(--red); font-weight:700;">+8 dB</span></div>
        <div style="display:grid; grid-template-columns:repeat(12,1fr); gap:4px; height:14px;">
          <div style="background:var(--green);"></div><div style="background:var(--green);"></div><div style="background:var(--green);"></div><div style="background:var(--green);"></div>
          <div style="background:var(--green);"></div><div style="background:var(--green);"></div><div style="background:var(--yellow);"></div><div style="background:var(--yellow);"></div>
          <div style="background:var(--orange);"></div><div style="background:var(--red);"></div><div style="background:var(--red);"></div><div style="border:1px solid var(--ink);"></div>
        </div>
      </div>
      <div style="display:flex; align-items:baseline; gap:10px;">
        <span class="kpi-num" style="font-size:56px; color:var(--red);">0.035</span>
        <span class="mono" style="color:var(--ink-light);">% WRMS · 抖晃率实测上限</span>
      </div>
    </section>
    <div style="display:flex; flex-direction:column; gap:16px;">
      <section class="card" style="flex:1; justify-content:center;">
        <span class="color-tag" style="background:var(--green);">02 // HEADROOM</span>
        <div class="kpi-num" style="font-size:48px;">+8.0<span class="mono" style="font-size:14px; margin-left:4px;">dB</span></div>
        <p>双级甲类前置放大，磁带饱和前保留充沛动态余量。</p>
      </section>
      <section class="card" style="flex:1; justify-content:center;">
        <span class="color-tag" style="background:var(--orange);">03 // CHASSIS</span>
        <div class="kpi-num" style="font-size:48px;">240<span class="mono" style="font-size:14px; margin-left:4px;">g</span></div>
        <p>压铸镁合金轻量化机身，单手握持零共振杂音。</p>
      </section>
    </div>
  </main>
  <footer class="slide-footer">
    <span>SOUND LAB TOKYO · 1984 CATALOG EDITION</span>
    <span>CAT. 02 / 06</span>
  </footer>
</div>
```
