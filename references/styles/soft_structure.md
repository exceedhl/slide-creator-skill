# Style: Soft Structure

## 1. 风格定位与视觉哲学
- 浅灰底上的白卡片，像轻轻浮起。
- 标题用现代 Grotesk，字距略紧。
- 一种中饱和强调色，其余保持灰。
- 圆角 12px，阴影几乎看不见。

## 2. 色彩与字阶系统
```html
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap" rel="stylesheet">
```
```css
:root {
  --primary: #111827;
  --accent: #059669;
  --accent-light: #6EE7B7;
  --bg-base: #F9FAFB;
  --bg-surface: #FFFFFF;
  --text-main: #1F2937;
  --text-light: #6B7280;
  --grid-line: #E5E7EB;
  --font-family: "Outfit", -apple-system, sans-serif;
}

/* 变体: investor_pitch (高视觉张力创投路演风) */
/* :root { --accent: #8B5CF6; --accent-light: #C4B5FD; --font-family: "Outfit", sans-serif; } */
/* h1 { font-size: 60px; font-weight: 800; letter-spacing: -0.04em; } */

.slide { font-family: var(--font-family); }
h1 { font-size: 48px; font-weight: 700; letter-spacing: -0.02em; margin: 0; color: var(--primary); line-height: 1.2; }
h2 { font-size: 20px; font-weight: 600; margin: 0; color: var(--primary); }
p, li { font-size: 15.5px; line-height: 1.65; color: var(--text-light); } /* 密度自适应：高密 14px / 常规 15.5px / 疏朗卡片 17–19px */
.card {
  background: var(--bg-surface); border-radius: 12px; border: none;
  box-shadow: 0 8px 30px -10px rgba(0,0,0,0.06); padding: 26px;
}
```

## 3. 版式偏好与空间节奏
整页骨架见 [references/layouts.md](../layouts.md)。优先选用 **L7 柔和 Bento 卡片网格**、**L3 顶部指标卡片 + 双栏** 与 **L4 62/38 图表卡片 + 解读**；卡片间距宽于正文。路演变体把标题放大、强调色改紫。

## 4. 标志性组件与视觉工艺
```css
.pill { display: inline-block; padding: 4px 12px; border-radius: 999px; background: rgba(5,150,105,0.1); color: var(--accent); font-size: 12px; font-weight: 600; margin-bottom: 8px; }
```

## 5. 严格禁忌
纯黑底板、粗硬边框、过度饱和刺眼配色、硬锐直角卡片。

## 6. 标准参考页
```html
<div class="slide">
  <header class="slide-header">
    <span class="pill">PRODUCT ARCHITECTURE</span>
    <h1>将复杂业务逻辑抽象为极简卡片流</h1>
  </header>
  <main class="slide-main" style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
    <section class="card">
      <h2>即时数据摄入</h2>
      <p>通过无状态边缘 Worker 节点，单日平稳承载超过 12 亿次事件流分发与动态清洗。</p>
    </section>
    <section class="card">
      <h2>沉浸交互界面</h2>
      <p>微前端组件原子化拆分，首屏交互耗时（FID）低于 80ms，提供近乎原生应用的响应体验。</p>
    </section>
  </main>
</div>
```
