# Slide Creator Skill 现代化重构与精简方案（综合版）

> **评审与综合来源**：Gemini 4 Argon, Claude Opus 5.5, Grok 4.7  
> **制定日期**：2026-10-27  
> **目标**：照顾各种模型能力边界（自适应前沿多模态大模型至轻量级模型），彻底剔除冗余约束与物理矛盾，打造更轻量、更高审美、自闭环的幻灯片生成体系。

---

## 一、 核心痛点与改造总原则

### 1. 当前存在的致命硬伤
* **语法与文件损坏**：`SKILL.md` 第 33 行被意外截断（`对于**图文高密度、数据展示、复杂组## **3. 语义层…`），部分栅格与路由说明丢失。
* **孤儿组件**：`references/components/` 中的 `flywheel.md`、`system_diagram.md`、`value_chain.md` 拥有高质量规范，但**未在 `SKILL.md` 路由表中注册**，模型永远无法按需读取。
* **物理/数学死循环**：`24×24` 强制网格在 720px 高度下，23 条 gap（若 gap 为 24px 则吞噬 552px；在 48/60px 下直接远超 720px）会引发严重的排版物理崩溃。
* **伪机器协议**：`references/styles/` 中的庞大伪 JSON 与 `data-slot`/`data-component` 属性在全工程中没有任何代码消费，纯属人肉解析负担。
* **遗留死代码**：`scripts/editor.js`（31KB 旧版 Tweakpane 编辑器）与当前系统完全解耦脱节。

### 2. 改造总原则（多模型兼顾原则）
* **硬契约严格锁定（托底中轻量模型）**：
  * 画布固定为 `1280×720`，单根 `<div class="slide">`，自包含 CSS。
  * 采用“三明治流式结构（Header + Main Body + Footer）”作为默认推荐，避免模型在绝对行跨度中计算翻车。
* **表现层充分松绑（释放顶级模型原生审美）**：
  * 废除强制 24×24 纵向死板网格、废除零空偏校验、废除 Grid Math CoT 验算注释。
  * 内部排版允许模型自主选择 12 列 Grid、自适应 Bento 卡片或 Flex 流。
* **混合渲染策略（兼顾美观与文字自适应）**：
  * **几何/连线/背景**：全面拥抱原生内联 SVG（放弃反人类的 CSS `clip-path` 梯形计算和坐标查表）。
  * **可读文本/段落**：保留在标准 HTML DOM 节点中，利用绝对定位或 flex/grid 与 SVG 图形叠放，避免 SVG `<text>` 无法自动折行排版的顽疾。
* **直给 CSS 模板（杜绝 AI 通用塑料风）**：
  * 废除风格文件中的伪 JSON Token，直接提供 `:root` 变量块与签名特效 CSS（如纸张噪点、JIS印章、手绘圆角等）。

---

## 二、 详细修改内容对比

### 1. `SKILL.md` 核心定义重构（~516行 $\to$ ~180行）

| 模块 | 现状 | 改造后方案 |
| :--- | :--- | :--- |
| **§1 Profile** | 长篇大论的“顶级架构师”人设 | 压缩为 3 行：职责定位、自包含自运行交付。 |
| **§2 物理层** | 24x24 绝对栅格、零空偏（strict/relaxed/off）、Grid Math 注释 | **彻底重构为三明治画布模型**：<br>• 画布尺寸锁死 `1280×720`<br>• 根节点 `<div class="slide">`<br>• 推荐 Header + Main(flex:1) + Footer 骨架<br>• 彻底删除零空偏和行数验算注释。 |
| **§3 语义层** | 缺失孤儿组件，冗长的 `data-*` 契约要求 | • 修复路由表，正式挂载 10 个外部组件。<br>• 彻底废除 `data-component`、`data-slot` 约定。 |
| **§4 表现层** | 100 行 Token 映射规则，硬编码解释 JSON | • 删掉 Token 映射教程，风格直接提供原生 `:root` CSS。<br>• 删掉 `references/archetypes/` 目录，将 Bento 与出血（Full-bleed）各缩减为 5 行核心指令放入主文件。 |
| **§5 渲染层** | 冗长的图片像素手算公式（`(1160-23*gap)/24`）、反现代的“禁用 object-fit” | • 彻底删除尺寸推算表。<br>• 规范：图片一律结合构图选标准比例（16:9, 4:3, 1:1, 3:4），容器声明 `width:100%; height:100%; object-fit:cover;`。 |
| **§6 工作流** | Phase 1 与 Phase 2 人为割裂，必须等待人类指令才开始纠错 | • 合并为**一体化流水线**：生成 $\to$ 组装与自检 $\to$ 模型看图/排查截断静默自愈 $\to$ 交付并启动编辑器。<br>• Phase 0 Blueprint 仅在 $>5$ 页或用户主动要求时触发，详细字段下沉。 |
| **§7-8 QA & 禁忌** | G01~G10 冗长裁判清单，包含 Whitespace 裁决 | • 缩减为 4 条硬错误标准（文字截断、画布溢出、字号过小、图片加载失败）+ 视觉对齐自查。 |

---

### 2. 组件库重构（`references/components/`，10个文件瘦身为 ~25-30行/个）

统一改为四段式极简架构：
```markdown
# [组件名称]
## 1. 适用场景 / 路由防呆（区分相邻组件）
## 2. 混合结构约定（SVG 几何 + HTML 文本）
## 3. 核心失败模式（2-3条典型反例）
## 4. 推荐结构代码片段（无硬编码样式，仅示意 DOM 结构）
```

* **`flywheel.md`**：删除 228 行中的 3~6 节点三角函数查表与弧线避让公式，改为利用 SVG `<circle>` + `<path marker-end="url(#arrow)">`，或 CSS `transform: rotate() translateY()`，文字使用绝对定位浮层。
* **`pyramid.md`**：删除 `clip-path` 等差梯形计算公式，改为左侧 `<svg viewBox="0 0 400 400">` 直接画平滑梯形/三角形切片，右侧 Flex 列表排布文本。
* **`funnel.md`**：删除 `div` 拼接的向下箭头阵列，改用原生 SVG 多边形切片 + HTML 数据指示。
* **`chart.md`**：删除 ECharts 的长篇 `setOption` 代码，保留选型指南与去噪原则；简单图表推荐原生 SVG/CSS 绘制。
* **`staircase.md` / `timeline.md` / `matrix.md` / `system_diagram.md` / `value_chain.md`**：剔除内部八段式中重复的 QA 与 Styling Hooks，仅保留核心几何约束与文字外置防遮挡原则。

---

### 3. 风格库重构（`references/styles/`，10个文件去 JSON 化）

统一转为**开箱即用原生 CSS 模板**：
```markdown
# Style: [风格名]
## 1. 视觉哲学（3-4条美学定调）
## 2. 版式倾向（1-2句自然语言，如“不对称大标题”、“全出血沉浸”）
## 3. 主题样式模板（可直接拷贝至 <style>）
:root {
  --primary: ...;
  --accent: ...;
  --bg-base: ...;
  --font-family: ...;
}
.card { ... }
## 4. 标志性特征/特效 CSS（如纸纹噪点、印章、角标、手绘圆角）
## 5. 严格禁忌项（合并原 Global Primitives 与 Forbidden Patterns）
## 6. 标准参考页代码（1页极简 Few-Shot 片段）
```

---

### 4. 监测与自动化脚本重构

#### (1) `scripts/simple_layout_inspector.js` 改造
* **修正检测视口**：从 `1920×1080` 改为与画布物理严格一致的 `1280×720`。
* **剔除噪音指标**：
  * 彻底删除 `checkWhitespace`（底部空白检测）。
  * 剔除针对装饰性层叠的 Overlap 报警。
* **精炼硬指标输出**：
  * 检测 `scrollHeight > clientHeight + 1` 且存在 `overflow: hidden` 的元素（文字截断）。
  * 检测超出 `1280×720` 画布边界的元素（物理溢出）。
* **新增截图功能（多模态赋能）**：
  * 运行检查时自动输出 `qa_slide_XX.png` 到当前工作区，赋予具备 Vision 能力的模型直观检视版面美感的能力。

#### (2) 清理遗留垃圾
* 删除无引用的废弃文件：`scripts/editor.js`。
* 删除 Git 跟踪中的 `.DS_Store` 文件。

---

## 三、 四阶段落地执行计划

```mermaid
graph TD
    A[Phase 1: 清理与基础设施修复] --> B[Phase 2: SKILL.md 核心重写]
    B --> C[Phase 3: 组件与风格库现代化改造]
    C --> D[Phase 4: 脚本升级与全流程验证]
```

### Phase 1：清理与基础设施修复
1. 删除 `scripts/editor.js`（确认系统使用 `scripts/editor/index.js`）。
2. 删除被 Git 误提交的 `.DS_Store` 并完善 `.gitignore`。
3. 删除 `references/archetypes/` 目录（将核心概念暂存准备并入主文件）。

### Phase 2：重写 `SKILL.md`（核心精简）
1. 修复第 33 行被截断的文本损坏 Bug。
2. 引入三明治 Flex 画布流（Header + Main + Footer），替代原 24×24 强制网格。
3. 移除零空偏判定规则、Grid Math 注释和图片尺寸推算公式。
4. 将 10 个组件统一录入路由索引，精简 Phase 0/1/2 流程为闭环工作流。

### Phase 3：组件库与风格库轻量化
1. **重构 10 个组件文件**：
   * 将 `references/components/*.md` 全部精简为四段式（~30行/个）。
   * 全面废除坐标查表与 `clip-path` 梯形计算，采用原生 SVG + HTML 混合模式。
2. **重构 10 个风格文件**：
   * 移除 `references/styles/*.md` 中的伪 JSON Token 块。
   * 转为原生 `:root` 样式声明 + 特色装饰 CSS 片段 + Few-shot 片段。

### Phase 4：脚本升级与端到端验证
1. 改造 `scripts/simple_layout_inspector.js`：
   * 视口调整为 1280×720，剔除留白与正常重叠检测。
   * 增加自动生成 `qa_slide_XX.png` 截图功能。
2. 端到端功能测试：
   * 运行一份包含复杂图表、流程图、配图的多页幻灯片生成任务。
   * 验证打包脚本、自检脚本及 Web 编辑器全链路是否正常通畅。

---

## 四、 成果预期

* **上下文占用减少 60%**：`SKILL.md` 从 38KB（516行）精简至约 15KB（~180行），组件与风格调用上下文压缩约 70%。
* **生成成功率显著提升**：消除了纵向 Gap 挤占画布高度导致的物理溢出问题，根除了“计算网格行数”带来的幻觉与格式错位。
* **高低模型普适性**：前沿模型可自由发挥多模态视觉直觉与原生 SVG 几何能力；轻量模型依靠三明治默认骨架与开箱即用的 CSS 模板稳定输出，不再因复杂规则链条而产生指令漂移。
