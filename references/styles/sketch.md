# Style: Sketch (手绘笔记本与创意工作坊风)

## 1. 风格定位与视觉哲学
把幻灯片变成一张**贴满便利贴、记号笔草图与手绘箭头的高颜值创意白板/点阵手账**。适用于设计冲刺（Design Sprint）、产品头脑风暴、迭代复盘、教学工作坊与早期原型推演：
- **点阵纸面 × 记号笔墨色**：温暖米白手账纸（`#FDFBF6`）配 `22px` 柔和圆点网格，所有线框与手绘图形用炭黑记号笔（`#262626`）勾勒，呈现真实纸面笔触。
- **手绘不规则圆角 × 实色硬投影**：用非对称 `border-radius` 模拟手画方框，配 `4px 4px 0 #262626` 实色硬偏移阴影（零模糊）；允许 1–2 张便利贴轻微倾斜（`±1.2°–1.8°`），但保持正文阅读轻松不头晕。
- **记号笔荧光高亮 × 和纸胶带**：以**珊瑚红**（`#E5484D`）与**钴蓝圆珠笔**（`#2563EB`）作重点批注，**浅黄荧光笔**（`#FEF08A`）划出关键词，卡片顶部可贴半透明和纸胶带（`.tape`，绝对定位贴在边沿上，不挤占内部排版）。
- **手绘内联 SVG 图解**：流程图、箭头、圆圈批注与简易柱状图采用 `stroke-linecap: round; stroke-linejoin: round` 的手绘风格内联 SVG 折线/弧线，让整个白板活起来。

## 2. 色彩与字阶系统

### 2.1 色板与本地优先轻量手写字体栈
> 严禁外链未分片的超大体积整包中文字体。西文与中文标题使用 Google Fonts 自动分片按需加载的 `Kalam` / `Patrick Hand` / `ZCOOL KuaiLe`（站酷快乐体，仅下载当前页用到的字符切片；离线自动回落至本机 `Hannotate SC` / `LXGW WenKai`），中文正文优先命中本机 `LXGW WenKai`（霞鹜文楷）兼顾现代手账感与极佳可读性。

```html
<!-- Google Fonts 按字符分片加载；离线自动回落至本地 LXGW WenKai / Hannotate SC / Kaiti SC -->
<link href="https://fonts.googleapis.com/css2?family=Kalam:wght@700&family=Patrick+Hand&family=ZCOOL+KuaiLe&display=swap" rel="stylesheet">
```
```css
:root {
  --ink: #262626;                 /* 炭黑记号笔 */
  --ink-light: #635E56;           /* 铅笔灰说明与页脚 */
  --primary: var(--ink);
  --accent: #E5484D;              /* 珊瑚红批注笔 */
  --accent-blue: #2563EB;         /* 蓝圆珠笔辅色 */
  --accent-green: #16A34A;        /* 荧光绿对勾/通过态 */
  --highlight: #FEF08A;           /* 记号笔淡黄高亮 */
  --sticky-yellow: #FFFBEB;       /* 浅黄便利贴纸 */
  --sticky-blue: #F0F7FF;         /* 浅蓝便利贴纸 */
  --sticky-mint: #F0FDF4;         /* 浅薄荷便利贴纸 */
  --bg-base: #FDFBF6;             /* 米白点阵手账纸 */
  --bg-surface: #FFFFFF;          /* 纯白便签卡 */
  --text-main: var(--ink);
  --text-light: var(--ink-light);
  --grid-line: #E4DFD5;
  --font-display: "Kalam", "ZCOOL KuaiLe", "Hannotate SC", "HanziPen SC", "LXGW WenKai", "Kaiti SC", cursive;
  --font-family: "Patrick Hand", "LXGW WenKai", "Hannotate SC", "Kaiti SC", "PingFang SC", sans-serif;
}
```

### 2.2 排版与密度自适应字阶
```css
.slide {
  font-family: var(--font-family); color: var(--ink);
  background-color: var(--bg-base);
  background-image: radial-gradient(#DED8CC 1.25px, transparent 1.25px);
  background-size: 22px 22px;
  padding: 44px 54px 34px; gap: 20px;
}
h1 {
  font-family: var(--font-display); font-size: 40px; font-weight: 400;
  line-height: 1.22; margin: 0; color: var(--ink);
}
h2 { font-family: var(--font-display); font-size: 22px; font-weight: 400; margin: 0; color: var(--ink); line-height: 1.28; }
p, li { font-size: 17px; line-height: 1.55; color: var(--ink); margin: 0; }
/* 密度自适应：高密便签墙 15–15.5px ｜ 常规工作坊 16.5–17.5px ｜ 疏朗大观点/封面 18.5–21px */
.lead { margin-top: 6px; font-size: 16.5px; color: var(--ink-light); line-height: 1.5; }
.kpi-num { font-family: var(--font-display); font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1.02; color: var(--ink); }
.slide-footer {
  flex: 0 0 auto; display: flex; justify-content: space-between; align-items: center;
  padding-top: 10px; border-top: 1.5px dashed var(--grid-line);
  font-size: 13px; color: var(--ink-light);
}
```

| 层级 | 推荐字号与字重 | 适用场景 |
| :--- | :--- | :--- |
| **封面手写主标题** | `52–60px` / `700` / 行高 `1.14` | 工作坊主题、设计冲刺标题 |
| **常规页主标题 (`h1`)** | `36–42px` / `700` / 行高 `1.18` | 页面核心问题或假设（关键词可用 `.mark` 淡黄荧光划出） |
| **手写大数字 (`.kpi-num`)** | `42–56px` / `700` | 关键转化率、用户样本数、耗时对比 |
| **便签/模块标题 (`h2`)** | `20–23px` / `700` | 便利贴标题、步骤名 |
| **正文与批注** | `16.5–17.5px` 基准（`15–20px` 自适应） | 便签内容、手写复盘要点（严格 ≥ 12px） |

## 3. 版式偏好与空间节奏
整页骨架见 [references/layouts.md](../layouts.md)：
- **L7 不对称手账便签网格**：1 张核心大白卡（可配手绘 SVG 草图/流程）+ 2–3 张不同浅色便利贴（`.sticky-yellow` / `.sticky-blue` / `.sticky-mint`），其中最多 2 张微倾 `±1.2°–1.6°`，保留自然贴纸错落感。
- **手绘流程 / 看板（PROCESS_FLOW）**：3–4 张横向便签卡片，中间用**手绘微弧内联 SVG 箭头**连接，顶部加批注标签。
- **2×2 手绘白板矩阵（MATRIX）**：十字虚线坐标轴（内联 SVG）把点阵纸分成四象限，每个象限放 1–2 张带胶带的小便利贴，天然契合需求优先级评审。
- **便利贴防拉长与数据贴身法则**：
  - **严禁把内容很少的便签卡用 `align-items: stretch` 拉成通高 450px+ 的空心大白板**；流程看板、双卡复盘与封面右侧便签应使用 `align-items: center` 让卡片自然紧贴内容高度（或在便签底部放 1 条虚线分隔的「负责人 / 验收标准」收口），让点阵手账纸在卡片周围自然呼吸。
  - 手绘横条图的数值标签必须**紧贴条形末端**（`barEnd + 10px`），严禁把数值推到卡片最右边导致条形与数字断开。
- **严禁卡片贴死边缘**：带微倾和 `4px` 硬投影的卡片容器外围留足 `20px–28px` 间距，防止倾斜角互相碰撞或裁切。

## 4. 标志性组件与视觉工艺
```css
/* 1. 手绘不规则边框便签卡 + 4px 实色硬偏移阴影 */
.card {
  position: relative; background: var(--bg-surface);
  border: 2px solid var(--ink);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  box-shadow: 4px 4px 0 var(--ink);
  padding: 22px 24px; display: flex; flex-direction: column; gap: 10px; min-height: 0;
}
.card.sticky-yellow { background: var(--sticky-yellow); }
.card.sticky-blue   { background: var(--sticky-blue); }
.card.sticky-mint   { background: var(--sticky-mint); }
.tilt-a { transform: rotate(-1.3deg); }
.tilt-b { transform: rotate(1.1deg); }

/* 2. 顶部绝对定位和纸胶带（贴在卡片上边沿，不挤占内部文字空间） */
.tape {
  position: absolute; top: -11px; left: 50%; transform: translateX(-50%) rotate(-3deg);
  width: 82px; height: 20px; background: rgba(254, 240, 138, 0.82);
  border-left: 1px dashed rgba(38,38,38,0.18); border-right: 1px dashed rgba(38,38,38,0.18);
  pointer-events: none;
}

/* 3. 荧光记号笔划重点 */
.mark {
  background: linear-gradient(180deg, transparent 48%, var(--highlight) 48%, var(--highlight) 92%, transparent 92%);
  padding: 0 4px;
}

/* 4. 珊瑚红/蓝圆珠笔手写标签 */
.tag {
  display: inline-block; width: fit-content; padding: 2px 10px;
  border: 1.5px solid var(--accent); color: var(--accent);
  border-radius: 999px; font-size: 13px; font-weight: 700;
}
```

## 5. 严格禁忌
- ❌ **严禁模糊阴影与标准机械圆角**：禁用 `border-radius: 8px/12px` 与 `box-shadow` 羽化模糊。
- ❌ **严禁外链超大中文字体 CDN**：保持离线流畅可用。
- ❌ **严禁过度倾斜或整页死板对齐**：单张卡片旋转严禁超过 `±2°`，也不要让所有卡片像后台管理表格一样机械齐平。
- ❌ **严禁和纸胶带塞进普通文档流挤坏排版**：`.tape` 必须绝对定位在卡片顶边。
- ❌ **严禁空心拉长便签与断链标注**：严禁把 2–3 行文字的便签撑成满屏高度空板；手绘条形图数值必须紧贴条形末端，不推至最右边缘。
- ❌ **严禁使用 Emoji 替代手绘 SVG 图标/勾选框**，严禁在正文中泄露 `Sketch` 等内部风格代号。

## 6. 标准参考页
```html
<div class="slide">
  <header class="slide-header">
    <span class="tag">Sprint 42 · 结账体验复盘</span>
    <h1 style="margin-top:8px;">把配送时效提前展示，弃单率<span class="mark">直接腰斩</span></h1>
    <p class="lead">基于 3,200 笔真实结账会话录屏与两周 A/B 实验草图总结。</p>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1.15fr 0.85fr; gap:30px; align-items:stretch; padding-top:8px;">
    <section class="card sticky-yellow tilt-a" style="justify-content:space-between;">
      <span class="tape"></span>
      <div style="display:flex; flex-direction:column; gap:10px;">
        <h2>01 / 关键观察：用户怕的不是慢，是未知</h2>
        <p>过去把预计送达时间藏在付款最后一步，超过三分之一的新客在填写地址后直接跳出。</p>
      </div>
      <!-- 手绘风格内联 SVG 对比草图 -->
      <svg viewBox="0 0 460 118" style="width:100%; height:118px;">
        <text x="10" y="28" font-size="14" fill="#635E56">改版前弃单率</text>
        <rect x="125" y="12" width="248" height="24" rx="4" fill="#FFFFFF" stroke="#262626" stroke-width="2"/>
        <text x="384" y="29" font-size="16" font-weight="700" fill="#262626">32%</text>
        <text x="10" y="76" font-size="14" fill="#262626" font-weight="700">提前展示时效</text>
        <rect x="125" y="60" width="86" height="24" rx="4" fill="#FEF08A" stroke="#262626" stroke-width="2"/>
        <text x="224" y="77" font-size="18" font-weight="700" fill="#E5484D">11% (-21pp)</text>
        <path d="M 350 42 Q 332 64 298 68" fill="none" stroke="#E5484D" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
      </svg>
      <p style="font-size:14.5px; color:var(--ink-light);">备注：未增加任何物流补贴，仅调整信息展示顺序。</p>
    </section>
    <div style="display:flex; flex-direction:column; gap:22px;">
      <section class="card tilt-b" style="flex:1; justify-content:center;">
        <span class="tape" style="background:rgba(191,219,254,0.82); transform:translateX(-50%) rotate(3deg);"></span>
        <h2>02 / 下一轮待验证假设</h2>
        <p>如果在购物车页增加「一键带入常购清单」，老客 30 天复购频次能否提升至 <strong style="color:var(--accent-blue);">2.1×</strong>？</p>
      </section>
      <section class="card sticky-mint" style="flex:1; justify-content:center;">
        <h2>03 / 下周行动清单</h2>
        <ul style="padding-left:20px; display:flex; flex-direction:column; gap:6px;">
          <li>周二前上线常购清单灰度（10% 流量）</li>
          <li>周五复核首单转化与客单价波动</li>
        </ul>
      </section>
    </div>
  </main>
  <footer class="slide-footer">
    <span>增长实验白板 · 2026 Q4</span>
    <span>02 / 05</span>
  </footer>
</div>
```
