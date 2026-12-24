# Style: NIO (Blue Sky Coming / 蔚来先锋工程风格)

## 1. 风格定位与视觉哲学
供科技研发、整车与软件工程评审、架构演进汇报与现代科技产品演示使用。融合**北欧极简留白 × 精密车载仪表（HUD）秩序 × 天际线（Horizon）几何**：
- **晴空青蓝 × 深空玄黑 × 冰川纯白**：以高纯净度白底（`#FFFFFF`）与深空黑（`#0B0E14`）构筑双模态舞台，以蔚来标志性晴空青蓝（`#00A3A6` / `#00B5B8`）作为唯一焦点色，辅以冷铝灰（`#F6F8FA`）与冰川浅青（`#F2F8F9`）呈现工业精密感（避免偏绿的医院薄荷底）。
- **彻底去容器化与直角精密（0-Radius Precision）**：全场纯粹直角（`border-radius: 0`）、零模糊阴影（`box-shadow: none`），不用线框卡片或圆角胶囊；依靠字阶落差、发丝细线、无边框浅色块及**深空黑分栏半出血**界定层级。
- **双模态节奏（Mode A × Mode B）**：**Mode A 白底工程页（约 75%–80%）**高效承载数据、图表、门禁表与架构拆解；**Mode B 深空黑全出血页（约 20%–25%）**作为封面或关键战略转折页，以极细发光天际线（Horizon Rule）营造克制先锋气场（严禁在页面正文中打印 `MODE B` 等内部代号）。
- **精密仪表字阶与无分割页脚**：告别笨重 `800` 特粗黑块字，Hero 遥测数值采用 `600`–`700` 字重 + `tabular-nums` + `-0.03em` 紧字距，配常规体浅灰单位；页脚保持 NIO 标志性的**无顶部边框**（极简通透）。

## 2. 色彩与字阶系统

### 2.1 主题样式模板（NIO Palette）
```css
:root {
  --primary: #0F172A;           /* 工程主墨色：标题、核心基准 */
  --accent: #00A3A6;            /* 晴空青蓝：唯一焦点指标、关键曲线、通过态 */
  --accent-dark: #0E7490;       /* 深海青：高对比强调 */
  --accent-light: #22D3EE;      /* 暗底晴空亮青：Mode B 与深色出血栏点睛 */
  --bg-base: #FFFFFF;
  --bg-surface: #F6F8FA;        /* 冷铝浅灰：表头、次级区块 */
  --bg-surface-tint: #F2F8F9;   /* 冰川浅青：轻量结论带、重点行 */
  --bg-dark: #0B0E14;           /* 深空黑：Mode B 与深色出血侧板 */
  --text-main: #1E293B;
  --text-light: #64748B;
  --grid-line: #E2E8F0;
  --data-muted: #94A3B8;
  --data-neg: #DC2626;          /* 仅限门禁未通过/异常告警圆点与负向差值 */
  --font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", "PingFang SC", "Helvetica Neue", sans-serif;
}
.slide {
  font-family: var(--font-family); background: var(--bg-base); color: var(--text-main);
  padding: 46px 64px 36px 64px; gap: 18px; border-radius: 0;
}
.slide-header { flex: 0 0 auto; padding-bottom: 12px; position: relative; }
.slide-header .horizon-tick { width: 32px; height: 2px; background: var(--accent); margin-bottom: 10px; }
h1 { margin: 0 0 6px 0; font-size: 26px; font-weight: 700; color: var(--primary); letter-spacing: -0.02em; line-height: 1.25; }
p.lead { margin: 0; font-size: 14px; line-height: 1.5; color: var(--text-light); }
p, li { font-size: 14.5px; line-height: 1.6; color: var(--text-main); margin: 0 0 8px 0; } /* 密度自适应：高密 13.5px / 常规 14.5–15.5px / 疏朗 16–18px */
strong { color: var(--primary); font-weight: 600; }
.kpi-num { font-variant-numeric: tabular-nums; font-weight: 600; letter-spacing: -0.03em; line-height: 1.08; }
/* NIO 标志性极简页脚：不加 border-top */
.slide-footer { flex: 0 0 auto; display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-light); }
```

### 2.2 核心字阶体系
| 层级 | 推荐字号与字重 | 适用场景 |
| :--- | :--- | :--- |
| **Mode B 封面 / 宣言大字** | `42px – 48px` 半粗 (`600`–`700`)，`-0.025em` | 封面战略主张、章节转折核心论断 |
| **Hero 遥测/工程指标** | `32px – 40px` 半粗 (`600`–`700`)，`tabular-nums` | 核心性能指标、阈值；单位缩小至 `13px–14px` 常规浅灰 |
| **Mode A 主标题 (Action Title)** | `25px – 26px` 粗体 (`700`)，`-0.02em` | 位于左上角，直接表达工程主张或评审结论 |
| **板块/图表标题** | `15px – 17px` 半粗 (`600`–`700`) | 分区标题、图题（配右侧 `12px` 单位） |
| **正文说明** | `14.5px` 基准（高密 `13.5px` / 常规 `14.5px–15.5px` / 疏朗 `16px–18px`），行高 `1.6` | 工程机理解析、执行准则说明（按页内内容密度自主调节） |
| **编号 / 状态标签 / 脚注** | `12px` 常规或半粗，`tabular-nums` | `01 / 感知层`、门禁状态与页码（严格 ≥ 12px） |

## 3. 版式偏好与空间节奏
整页通用骨架见 [references/layouts.md](../layouts.md)，图表与系统图防碰撞规则见 [chart.md](../components/chart.md)、[matrix.md](../components/matrix.md)、[system_diagram.md](../components/system_diagram.md)。
- **优先选用的版式原型**：
  - **L1 Mode B 深空黑天际线封面 / 过渡页**：`background: var(--bg-dark)`，配极细水平青蓝天际线（`1px` 渐隐发光线或左对齐 `48px × 2px` 青色锚条）与底部竖线分栏遥测指标。
  - **L2 Mode A × Mode B 分栏半出血（`Split-Bleed`）**：极契合 NIO 基因——左侧纯白放工程图表/门禁表、右侧 `var(--bg-dark)` 深空黑贴边承载核心结论与遥测大数；或左侧深空黑控制板 + 右侧纯白拆解。
  - **L3 顶部遥测指标带 + 双栏证据**：4 列竖发丝分隔指标带（仅 1–2 个焦点指标用 `var(--accent)`，其余用 `var(--primary)`），下方无边框工程表 + 解读。
  - **L4 62/38 工程图表 + 洞察** 与 **L6 双层门禁路线图 + 决策对比**。
- **禁用版式**：禁用 **L7 Bento 圆角卡片网格**。

## 4. 标志性组件与视觉工艺
```css
/* 1. 工程状态指示点（0 圆角或 6px 精密圆点，严禁圆角胶囊） */
.status { display: inline-flex; align-items: center; gap: 7px; font-size: 12.5px; font-weight: 500; }
.dot { width: 7px; height: 7px; display: inline-block; flex: 0 0 auto; }
.dot.pass { background: var(--accent); }
.dot.fail { background: var(--data-neg); }
.dot.pending { background: var(--data-muted); }

/* 2. 极简工程表格：零竖线、冷铝灰表头、数值右对齐、无外围封闭框；状态列紧邻右对齐数值列时加大左内边距 */
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th { background: var(--bg-surface); text-align: left; padding: 9px 12px; font-size: 12.5px; font-weight: 600; color: var(--primary); border-bottom: 1.5px solid var(--primary); }
td { border-bottom: 1px solid var(--grid-line); padding: 10px 12px; font-size: 12.5px; line-height: 1.45; color: var(--text-main); }
th.num-col, td.num-col { text-align: right; }
th.status-col, td.status-col { padding-left: 22px; }
tr.focus-row td { background: var(--bg-surface-tint); font-weight: 600; color: var(--primary); }

/* 3. 冰川浅青结论条（无边框、直角、轻盈收口） */
.nio-summary { background: var(--bg-surface-tint); padding: 12px 18px; display: flex; align-items: baseline; gap: 14px; font-size: 13px; line-height: 1.5; color: var(--text-main); }
.nio-summary .tag { flex: 0 0 auto; font-size: 12px; font-weight: 700; color: var(--accent); letter-spacing: 0.04em; }

/* 4. Mode B 天际线水平渐隐细线（封面右上方可叠加 ≤0.14 透明度晴空青径向氛围光斑，严禁刺眼霓虹） */
.horizon-line { height: 1px; width: 100%; background: linear-gradient(90deg, var(--accent-light) 0%, rgba(34,211,238,0.22) 38%, rgba(255,255,255,0.06) 100%); }
```

## 5. 严格禁忌
- ❌ **严禁在页面正文中打印 `MODE A` / `MODE B` 等内部模式代号**，也禁止在主标题上方加无关英文眉标。
- ❌ **严禁给页脚加 `border-top` 分割细线**（保持 NIO 极简无界页脚）。
- ❌ **严禁圆角、圆角胶囊与模糊阴影**：全场 `border-radius: 0`、`box-shadow: none`；状态区分用 7px 方点/圆点。
- ❌ **严禁把文本块装进带边框的方盒**，禁止 `border-left: 3px/4px solid <color>` 彩条。
- ❌ **严禁同排 KPI 全部刷青色或使用 `800` 过粗黑块字**；可见文字严格 ≥ 12px。

## 6. 标准参考页

### 示例 1：Mode A 纯白底遥测指标 + 工程门禁页
```html
<div class="slide">
  <header class="slide-header">
    <div class="horizon-tick"></div>
    <h1>热管理软件已把座舱预冷时间压到 4.5 分钟，NT3.2 可冻结标定</h1>
    <p class="lead">夏季 35°C 高温台架与路试复核。预冷与功耗均达标，电池均温策略留待下一班版本火车。</p>
  </header>
  <main class="slide-main" style="display:flex; flex-direction:column; gap:18px;">
    <section class="kpi-strip" style="display:grid; grid-template-columns:repeat(4,1fr); gap:24px; padding-bottom:14px; border-bottom:1px solid var(--grid-line);">
      <div>
        <div style="font-size:12px; color:var(--text-light); margin-bottom:4px;">01 / 座舱预冷时间</div>
        <div class="kpi-num" style="font-size:34px; color:var(--accent);">4.5<span style="font-size:13px; font-weight:400; color:var(--text-light); margin-left:3px;">分钟</span></div>
        <div style="font-size:12px; color:var(--text-light); margin-top:4px;">优于 4.8 分钟门禁上限</div>
      </div>
      <div style="border-left:1px solid var(--grid-line); padding-left:22px;">
        <div style="font-size:12px; color:var(--text-light); margin-bottom:4px;">02 / 电池模组温差</div>
        <div class="kpi-num" style="font-size:34px; color:var(--primary);">3.2<span style="font-size:13px; font-weight:400; color:var(--text-light); margin-left:3px;">°C</span></div>
        <div style="font-size:12px; color:var(--data-neg); margin-top:4px;">高于 2.8°C 门禁，延至 NT3.3</div>
      </div>
      <div style="border-left:1px solid var(--grid-line); padding-left:22px;">
        <div style="font-size:12px; color:var(--text-light); margin-bottom:4px;">03 / 巡航压缩机功耗</div>
        <div class="kpi-num" style="font-size:34px; color:var(--primary);">1.8<span style="font-size:13px; font-weight:400; color:var(--text-light); margin-left:3px;">kW</span></div>
        <div style="font-size:12px; color:var(--text-light); margin-top:4px;">高速工况均值达标</div>
      </div>
      <div style="border-left:1px solid var(--grid-line); padding-left:22px;">
        <div style="font-size:12px; color:var(--text-light); margin-bottom:4px;">04 / 故障诊断覆盖</div>
        <div class="kpi-num" style="font-size:34px; color:var(--primary);">12<span style="font-size:13px; font-weight:400; color:var(--text-light); margin-left:3px;">项</span></div>
        <div style="font-size:12px; color:var(--text-light); margin-top:4px;">100% 通过台架回归</div>
      </div>
    </section>
    <div class="nio-summary" style="margin-top:auto;">
      <span class="tag">门禁决议</span>
      <span>NT3.2 仅合入已通过验证的预冷与功耗标定参数，不改热泵拓扑；电池均温新策略留至 NT3.3 候车评审。</span>
    </div>
  </main>
  <footer class="slide-footer">
    <span>模拟数据 · 整车热管理台架与软件门禁记录</span>
    <span>02 / 06</span>
  </footer>
</div>
```

### 示例 2：Mode B 深空黑天际线过渡页
```html
<div class="slide cover" style="padding:64px 72px 40px; gap:0; background:var(--bg-dark); color:#F8FAFC;">
  <main class="slide-main" style="display:flex; flex-direction:column; justify-content:center; gap:22px;">
    <div style="width:44px; height:2px; background:var(--accent-light);"></div>
    <h1 style="margin:0; max-width:900px; font-size:46px; line-height:1.18; font-weight:600; letter-spacing:-0.025em; color:#FFFFFF;">先把热泵回路收成一条可验证的控制链</h1>
    <p style="margin:0; max-width:680px; font-size:16px; line-height:1.6; color:#94A3B8;">下一页核对 NT3.2 冻结包内所有门禁项与剩余风险的责任闭环。</p>
    <div class="horizon-line" style="margin-top:18px;"></div>
  </main>
  <footer class="slide-footer" style="color:rgba(255,255,255,0.48);">
    <span>模拟数据 · 整车热管理工程评审</span>
    <span>05 / 06</span>
  </footer>
</div>
```
