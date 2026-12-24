# Style: Business (McKinsey Editorial & Strategic Style)

## 1. 风格定位与视觉哲学
适用于高管战略汇报、董事会材料、财务与经营复盘、行业研究报告、技术白皮书及投融资决策。在确保商业与研究论证高密度、高效率传递的前提下，追求**出版级编辑优雅（Editorial Poise）与瑞士网格秩序**：
- **双轨制字阶权威（克制衬线主标题 × 粗体无衬线小标与数据）**：仅封面主标题与内容页主标题（Action Title `h1`）采用 `Songti SC / Noto Serif SC / Georgia` 经典衬线体，传达智识与战略分量；**页面内所有区块小标题（`h2` / `.exhibit-title` / 支柱标题）、正文、KPI 数值、表格与图表标注一律采用无衬线体**（小标题用 `700` 粗体无衬线，数据开启 `tabular-nums`）。摒弃满屏 `800` 特粗体的喧闹感，通过**大字号 + 精炼字重（`600`–`700`）+ 紧字距（`-0.03em`）**营造高管级气度。
- **线条三级克制铁律**：严禁在同一视觉区域 40px 内连续堆叠两条粗黑横线。全场严格遵守三阶线宽：`1.5px–2px solid var(--primary)` 仅用于表头封口/零轴/支柱顶帽；`1px solid var(--grid-line)` 用于头部底线、行间与页脚；`44px × 2px` 的 `var(--accent)` 微锚线仅在头部底线最左端或封面标题上方点睛。
- **单一视觉焦点（Rule of One Focal Point）**：同排 3–4 个指标中，仅将**最具战略突破意义的 1–2 个核心数字**赋予 `var(--accent)`，其余全部回归深邃 `var(--primary)` 墨色；深色封面/深色出血栏内大数字统一用纯白 `#FFFFFF`，仅以 `--accent-light` 点亮焦点标签。
- **去容器化与分栏明暗反差**：全场 0 圆角（`border-radius: 0`）、0 阴影（`box-shadow: none`）、零方框牢笼。除表头、合计行与选择性 `.takeaway-bar` 外，善用**左右分栏半出血（Split-Bleed）**的大块面深浅对比替代零碎卡片。

## 2. 色彩与字阶系统

### 2.1 行业主题色板推荐矩阵（Ink-Printed Domain Palettes）
按行业领域同步切换主墨色、油墨感焦点色与**同色温中性色阶**；暖色/红系主题的负向拖累柱优先用深岩灰（`--data-neg`），避免暖橙撞深红：

| 业务领域与主题场景 | 主墨色 (`--primary`) | 油墨焦点色 (`--accent`) | 浅高光 (`--accent-light`) | 负向辅色 (`--data-neg`) | 配套中性色阶 (`--bg-surface` / `--table-header` / `--grid-line`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01. 科技与医疗健康 (默认)** | `#0B1F33` (深邃海军墨) | `#005EA2` (麦肯锡钴蓝) | `#38BDF8` (晴朗天蓝) | `#9F1239` (克制绛红) | 冷灰：`#F8FAFC` / `#F1F5F9` / `#E2E8F0` |
| **02. 绿色能源与可持续 (ESG)** | `#0F291E` (深云杉墨绿) | `#0D7A58` (典雅松石绿) | `#10B981` (清透薄荷) | `#9F1239` (克制绛红) | 矿物灰：`#F6F9F7` / `#ECF3EF` / `#DCE6E0` |
| **03. 新消费与品牌出海** | `#1C1917` (深石板曜黑) | `#B44318` (烧赭赤陶橙) | `#FB923C` (暖陶亮橙) | `#57534E` (深暖岩灰) | 暖石灰：`#FAFAF9` / `#F4F3F1` / `#E7E5E2` |
| **04. 金融资本与资产管理** | `#141923` (深沉玄青黑) | `#8C1D2C` (波尔多酒红) | `#B83244` (资本绯红) | `#64748B` (冷岩板灰) | 象牙灰：`#FAF9F7` / `#F3F1ED` / `#E5E1DA` |
| **05. 高端制造与智能硬件** | `#18181B` (冷轧石墨黑) | `#B45309` (精工古铜琥珀) | `#F59E0B` (暖金琥珀) | `#52525B` (深钢灰) | 中性灰：`#FAFAFA` / `#F4F4F5` / `#E4E4E7` |
| **06. 董事会治理与审计合规** | `#09090B` (纯粹极黑) | `#334155` (冷钛深岩灰) | `#94A3B8` (高亮铂灰) | `#991B1B` (警示暗红) | 冷灰：`#F8FAFC` / `#F1F5F9` / `#E2E8F0` |

### 2.2 核心字阶体系
| 层级 | 字体与字号 | 字重与字距 | 色值与适用场景 |
| :--- | :--- | :--- | :--- |
| **封面主标题** | 衬线 `40px–42px`，行高 `1.24` | `700`，`-0.015em` | `#FFFFFF`；2 行以内，避免双字词中间断行 |
| **内容页 Action Title (`h1`)** | 衬线 `25px–26px`，行高 `1.26` | `700`，`-0.015em` | `var(--primary)`；力求 1 行精炼直达结论（分栏出血左栏控制在 18–22 字） |
| **副标题 / 导语 (`p.lead`)** | 无衬线 `14px–15px`（疏朗页可至 `16px`），行高 `1.5` | `400` | `var(--text-light)`；补充口径、时间范围或核心逻辑 |
| **Hero KPI 数值** | **无衬线** `32px–38px`，`tabular-nums` | `600`–`700`，`-0.03em` | 仅焦点项用 `var(--accent)`，其余用 `var(--primary)`；单位 `13px–14px` 常规体 |
| **模块/图表小标题 (`h2`)** | **无衬线** `15px–17px`（图题 `14px–15px`） | `700`，`-0.01em` | `var(--primary)`；页面内区块小标题一律用粗体无衬线（不用衬线），图题右侧配 `12px` 浅色单位标注 |
| **正文与要点 (`p, li`)** | 无衬线 `14.5px` 基准（高密 `13.5px` / 常规 `14.5px–15.5px` / 疏朗观点 `16px–18px`），行高 `1.6` | `400`（加粗 `600`） | `var(--text-main)`；按页内密度自主调节，可见文字（含表格/脚注）严格 ≥ 12px |

### 2.3 主题样式模板
```css
:root {
  --primary: #0B1F33;
  --accent: #005EA2;
  --accent-light: #38BDF8;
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
  font-family: var(--font-sans); background: var(--bg-base); color: var(--text-main);
  padding: 46px 64px 36px 64px; gap: 18px;
}
.slide-header { padding-bottom: 14px; border-bottom: 1px solid var(--grid-line); position: relative; }
.slide-header::after {
  content: ""; position: absolute; left: 0; bottom: -1px;
  width: 44px; height: 2px; background: var(--accent);
}
h1 { font-family: var(--font-serif); font-size: 25.5px; font-weight: 700; letter-spacing: -0.015em; margin: 0 0 6px 0; color: var(--primary); line-height: 1.26; }
h2 { font-family: var(--font-sans); font-size: 16px; font-weight: 700; letter-spacing: -0.01em; margin: 0 0 8px 0; color: var(--primary); line-height: 1.32; }
p.lead { font-size: 14px; line-height: 1.5; color: var(--text-light); margin: 0; }
p, li { font-size: 14.5px; line-height: 1.6; color: var(--text-main); margin: 0 0 10px 0; } /* 密度自适应：高密 13.5px / 常规 14.5–15.5px / 疏朗 16–18px */
strong { color: var(--primary); font-weight: 600; }
.kpi-num { font-family: var(--font-sans); font-variant-numeric: tabular-nums; letter-spacing: -0.03em; font-weight: 700; line-height: 1.08; }
```

## 3. 版式偏好与空间节奏
整页骨架与通用 CSS 见 [references/layouts.md](../layouts.md)，图表防碰撞规则见 [chart.md](../components/chart.md) 与 [matrix.md](../components/matrix.md)。
- **优先选用的版式原型**：以内容表达优先，在 **L1 全出血深墨封面**、**L2 左右分栏半出血**（`bleed-right` / `bleed-left` / `tinted`，建议占整份 Deck 15%–35% 形成明暗对比）、**L3 KPI 指标带 + 双栏**、**L4 62/38 非对称图表（瀑布桥接 / 纤细条形 / 直标折线 / 2×2 气泡矩阵）**、**L5 三支柱**、**L6 双层路线图 + Harvey Balls** 中按论证逻辑选用。
- **禁用版式**：禁用 **L7 Bento 卡片网格** 与一切带圆角/阴影的卡片阵列。
- **节奏控制**：底部 `.takeaway-bar` 建议用于 50%–65% 的数据/诊断页；三支柱或路线图页自带收口时不必机械叠加。行研报告与技术白皮书页可采用 `13.5px–14px` 高密正文，将核心图表与关键指标快报紧贴并排（条目间仅用 `1px solid var(--grid-line)` 水平细线分隔，严禁退回封闭线框卡片）。中文分栏序号统一用 `01` 或 `01 / 维度名`，不夹杂英文全大写 `PILLAR 01`。

## 4. 标志性组件与视觉工艺
```css
/* 1. 图表/证据区标题条：下方紧跟表格时加 .no-rule 消除双线叠加 */
.exhibit-head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; margin-bottom: 12px; border-bottom: 1px solid var(--grid-line); }
.exhibit-head.no-rule { border-bottom: none; padding-bottom: 0; margin-bottom: 8px; }
.exhibit-title { font-size: 14px; font-weight: 700; color: var(--primary); }
.exhibit-unit { font-size: 12px; color: var(--text-light); }

/* 2. 权威金融级表格：零竖线、顶部细封口、右对齐数值、合计行浅底 */
table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
th { background: var(--table-header); text-align: left; padding: 9px 12px; font-size: 12.5px; font-weight: 600; color: var(--primary); border-top: 1.5px solid var(--primary); border-bottom: 1px solid var(--primary); }
td { border-bottom: 1px solid var(--grid-line); padding: 10px 12px; font-size: 12.5px; line-height: 1.45; color: var(--text-main); }
th.num-col, td.num-col { text-align: right; }
tr.total-row td { background: var(--bg-surface); font-weight: 700; color: var(--primary); border-top: 1px solid var(--primary); border-bottom: 1.5px solid var(--primary); }

/* 3. 优雅底部启示条（上下发丝线 + 竖线分隔标签） */
.takeaway-bar { background: var(--bg-surface); border-top: 1px solid var(--grid-line); border-bottom: 1px solid var(--grid-line); padding: 11px 18px; display: flex; align-items: baseline; gap: 14px; font-size: 13px; line-height: 1.5; color: var(--text-main); }
.takeaway-bar .tag { flex: 0 0 auto; font-size: 12px; font-weight: 700; color: var(--accent); letter-spacing: 0.04em; padding-right: 12px; border-right: 1px solid var(--grid-line); }

/* 4. 出版级深色封面（右侧 ≤0.08 透明发丝网格 + 底部竖线分栏 KPI 带） */
.slide.cover { background: var(--primary); color: #FFFFFF; padding: 56px 68px 40px 68px; }
.slide.cover .cover-accent-rule { width: 48px; height: 2.5px; background: var(--accent-light); margin-bottom: 24px; }
.slide.cover .cover-kpis > div:not(:first-child) { border-left: 1px solid rgba(255,255,255,0.14); padding-left: 24px; }

/* 5. 底部标尺 */
.slide-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--grid-line); font-size: 12px; color: var(--text-light); }
```

## 5. 严格禁忌
- ❌ **严禁机械眉标**：内容页主标题上方禁止全大写英文小标签（如 `EXECUTIVE SUMMARY`、`KEY FINDINGS`）。
- ❌ **严禁粗线连续堆叠**：40px 垂直间距内禁止连续画两条 `1.5px–2px` 深色实线。
- ❌ **严禁焦点色泛滥与彩虹分色**：同排 KPI 焦点色不超过 1–2 处；平级模块同色，严格遵循行业色板。
- ❌ **严禁卡片方框病、插图牢笼化与左侧粗彩条**：绝不使用封闭灰底边框卡片、图外方框或 `border-left: 3px/4px solid <color>` 便签条。
- ❌ **严禁在 KPI 与表格中使用旧式衬线数字或 `800` 特粗黑块字**。
- ❌ **严禁圆角、投影与表格竖线**：全场 `border-radius: 0`、`box-shadow: none`。

## 6. 标准参考页
示范头部微锚线、单焦点色克制用法、`.exhibit-head.no-rule` 消除双线叠加与发丝启示条（分栏半出血骨架见 `references/layouts.md`）。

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
