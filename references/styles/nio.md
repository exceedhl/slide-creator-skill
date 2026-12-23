# Style: NIO (Blue Sky Coming / 蔚来风格规范)

## 1. 风格定位与核心场景
供蔚来内部技术研发、整车工程沟通、架构演进汇报与科技产品演示使用。
- **纯粹、先锋与工程秩序感**：以纯白底色（`#FFFFFF`）配合蔚来标志性的晴空青蓝（`#00A3A6`），呈现克制、高效、精密工业级的现代科技质感。
- **彻底去容器化（Anti-Containeritis）**：不使用线框卡片或盒中盒。平级模块直接融入纯白背景，依靠字阶落差与发丝级分割线（`border-top: 1px solid var(--rule-line)`）呈现工程层级。
- **双模态节奏控制**：
  - **Mode A（工程研讨/业务汇报，占 80%）**：纯白底高信息密度，横向发丝架构分层、版本火车、带序号闭环飞轮、结构化无边框表格。
  - **Mode B（关键概念过渡/全幅视觉，占 20%）**：深空黑（`#0B0E14`）全出血沉浸页，巨幅核心概念字。
- **统一几何与字号**：全场直角，`border-radius: 0`。状态区分用小圆点或直角标签，不用圆角胶囊。可见文字不小于 12px。页脚不加分割细线。

## 2. 色彩系统（NIO Palette）

```css
:root {
  --primary: #111827;
  --accent: #00A3A6;
  --accent-dark: #0F766E;
  --accent-light: #00B5B8;
  --bg-base: #FFFFFF;
  --bg-surface-tint: #F0FDFD;
  --bg-surface-gray: #F8FAFC;
  --bg-dark: #0B0E14;
  --text-main: #1F2937;
  --text-muted: #64748B;
  --rule-line: #E2E8F0;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
}
.slide { font-family: var(--font-family); background: var(--bg-base); color: var(--text-main); border-radius: 0; }
h1 { margin: 0; font-size: 26px; font-weight: 700; color: var(--primary); letter-spacing: -0.02em; }
.slide-footer { display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-muted); }
```

## 3. 核心排版原则与字阶权威体系

| 层级 | 推荐字号与字重 | 适用场景 |
|:---|:---|:---|
| **Hero 数据/指标** | `28px – 36px` 粗体 (800) | 核心指标数据、物理阈值，带 `tabular-nums` |
| **主标题 (Action Title)** | `24px – 26px` 粗体 (700) | 位于左上角，直接表达工程主张或系统结论 |
| **板块/分层标题** | `16px – 18px` 粗体 (700) | 架构分层、演进阶段、飞轮主节点标题 |
| **核心条目标题** | `14px` 粗体 (700) | 表格首列、清单条目标题 |
| **正文说明** | `13px – 14px` 规则体，行高 `1.55 – 1.65` | 工程机理解析、执行准则说明 |
| **小标签 / 单位 / 脚注** | `12px` 粗体或常规，字距不超过 `0.08em` | `01 / 应用层`、来源与页码 |

### 3.1 色块背景与出血布局
1. 用低饱和无边框色块区分层级：浅青 `#F0FDFD`、冷灰 `#F8FAFC`、深空黑 `#0B0E14`。色块保持直角。
2. 出血布局可用于顶栏指标带、底栏或左侧控制板。Mode B 整页使用 `.slide.cover` 并去掉内边距。
3. 表格只用整行浅灰背景区分行，不用纵向竖线与外围封闭边框。

### 3.2 典型版式模式库（按内容选用）
1. **分层系统架构**：3–4 层横向展开，用无边框色块条带区分应用、中间件与硬件层。
2. **多轨版本火车**：横向条带呈现 Major / Minor / Patch / Freeze。
3. **闭环飞轮**：环形 SVG 轨道带序号节点，圆心写核心收敛动力。
4. **多层指标看板**：场景、功能、算法、数据金标准分层呈现。

## 4. 严格禁忌
- ❌ 不在每个内容标题上方机械画顶部分割线，页脚也不加分割细线。
- ❌ 不把每个文本块装进带边框的方盒。
- ❌ 禁止 `border-left: 3px/4px solid <color>`。
- ❌ 禁止全页字号差小于 3px；可见文字不小于 12px。
- ❌ 大写仅限 1–3 个单词的代号标签。
- ❌ 主标题上方不加无关英文眉标。
- ❌ 全场平级模块同色，主视觉收敛在晴空青蓝与冷灰阶内。
- ❌ 全场直角，不加圆角。

## 5. 标准工程页 HTML 范例

示例只示范视觉语言。颜色走 `:root` 变量。模拟数据需在脚注标明。

### 示例 1：Mode A 纯白底架构分层页
```html
<div class="slide">
  <header class="slide-header">
    <h1>热管理软件已把座舱预冷时间压到 4.5 分钟</h1>
  </header>
  <main class="slide-main" style="display:flex; flex-direction:column; gap:16px; flex:1; justify-content:space-between;">
    <section style="border-top:2px solid var(--accent); padding-top:12px; display:grid; grid-template-columns:repeat(4, 1fr); gap:24px;">
      <div>
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">01 / 预冷时间</div>
        <div style="font-size:34px; font-weight:800; color:var(--accent); line-height:1.1; margin:4px 0;">4.5 <span style="font-size:14px;">分钟</span></div>
        <div style="font-size:12px; color:var(--text-muted);">夏季 35°C 模拟工况</div>
      </div>
      <div>
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">02 / 电池温差</div>
        <div style="font-size:34px; font-weight:800; color:var(--primary); line-height:1.1; margin:4px 0;">3.2 <span style="font-size:14px;">°C</span></div>
        <div style="font-size:12px; color:var(--text-muted);">模组最高与最低温差</div>
      </div>
      <div>
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">03 / 压缩机功耗</div>
        <div style="font-size:34px; font-weight:800; color:var(--primary); line-height:1.1; margin:4px 0;">1.8 <span style="font-size:14px;">kW</span></div>
        <div style="font-size:12px; color:var(--text-muted);">高速巡航平均功耗</div>
      </div>
      <div>
        <div style="font-size:12px; color:var(--text-muted); font-weight:600;">04 / 版本门禁</div>
        <div style="font-size:34px; font-weight:800; color:var(--primary); line-height:1.1; margin:4px 0;">NT3.2</div>
        <div style="font-size:12px; color:var(--text-muted);">本轮软件火车节点</div>
      </div>
    </section>
    <section style="border-top:1px solid var(--rule-line); padding-top:12px; display:grid; grid-template-columns:1fr 1fr; gap:40px;">
      <div>
        <div style="font-size:16px; font-weight:700; color:var(--primary); margin-bottom:6px;">座舱与电池共用热泵回路</div>
        <p style="font-size:13px; line-height:1.6; color:var(--text-main); margin:0;">预冷阶段优先把冷量分给座舱，电池回路保持旁通。达到目标温度后再切回均衡模式。</p>
      </div>
      <div>
        <div style="font-size:16px; font-weight:700; color:var(--primary); margin-bottom:6px;">控制策略按版本火车冻结</div>
        <p style="font-size:13px; line-height:1.6; color:var(--text-main); margin:0;">NT3.2 只收口标定参数，不再改热泵拓扑。未通过门禁的策略留到下一班火车。</p>
      </div>
    </section>
  </main>
  <footer class="slide-footer">
    <span>模拟数据 · 整车热管理台架与软件门禁记录</span>
    <span>02 / 06</span>
  </footer>
</div>
```

### 示例 2：Mode B 深色全出血过渡页
```html
<div class="slide cover" style="padding:0; gap:0; background:var(--bg-dark); color:#F8FAFC;">
  <main class="slide-main" style="display:flex; flex-direction:column; justify-content:center; padding:72px 80px;">
    <p style="margin:0 0 16px; font-size:14px; letter-spacing:0.08em; color:var(--accent-light);">MODE B</p>
    <h1 style="margin:0; max-width:920px; font-size:56px; line-height:1.15; font-weight:700; color:#F8FAFC;">先把热泵回路收成一条可验证的控制链</h1>
    <p style="margin:24px 0 0; max-width:720px; font-size:18px; line-height:1.5; color:#CBD5E1;">下一页回到白底工程页，核对 NT3.2 的门禁项与剩余风险。</p>
  </main>
</div>
```
