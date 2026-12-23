# slide-creator Skill Review

> **Reviewer: Claude Opus 5.5**  
> **Date: 2026-10-27**  
> 包含两部分：Part 1 精简评估（Bug / 重复 / 可下沉内容），Part 2 结合最新模型能力的二次评估。

---

# Part 1：精简评估


## 0. 现状概览

| 部分 | 体量 | 说明 |
|:---|:---|:---|
| `SKILL.md` | **38 KB / 516 行** | 每次触发都会**全量**加载，是精简的主要对象 |
| `references/styles/*.md` | 10 个，3–11 KB | 按需加载，问题不大 |
| `references/components/*.md` | 10 个，5–10 KB | 按需加载，内部有固定重复段落 |
| `scripts/` | build / inspector / editor | 有死代码 |
| `gallery/` | **约 60 MB PNG** | 跟着 skill 目录一起分发 |

> [!IMPORTANT]
> 核心思路：**SKILL.md 只保留"每次都要用"的规则 + 路由表**，只有部分场景才用的规则（生图、Blueprint、出血、旋转/层叠）下沉到 `references/`，按需读取。预计 SKILL.md 能从 516 行压到 **约 220–260 行**（减少约 50%）。

---

## 1. 先修：Bug 与自相矛盾（精简前必须处理）

| # | 位置 | 问题 |
|:---|:---|:---|
| B1 | [SKILL.md:33](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L33) | **文件损坏**：`对于**图文高密度、数据展示、复杂组�## **3. 语义层…` —— 一句话被截断，和 §3 标题粘在了一起，§2.2 的结尾内容已经丢失 |
| B2 | [SKILL.md:200](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L200)、[L216](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L216)、[L486](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L486) | 写死了风格名但和实际不符：`allow-rotation` 写的是"目前仅 Swiss Editorial"，实际 **sketch、sakura_chroma** 也是 `true`；`allow-z-overlap` 写的是"Swiss / Ethereal / Magazine Story"，实际漏了 **sketch、sakura_chroma** |
| B3 | [§5.4 L266](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L266) vs [Phase 1.0 L386](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L386) | §5.4 按栅格数直接算宽高比（"12×24≈8:9"），Phase 1.0 又说"忽略 gap 会让误差达到 20–50%"，前后矛盾 |
| B4 | [Phase 1.0 L410](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L410) vs [grid.md](file:///Users/lucas.huang/code/slide-creator-skill/references/archetypes/grid.md) | SKILL 说"精确匹配，不需要 object-fit"，grid.md 的出血示例却写了 `object-fit: cover` |
| B5 | [§2.2 L30](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L30) vs [§5.2.1 L196](file:///Users/lucas.huang/code/slide-creator-skill/SKILL.md#L196) | `relaxed` 的定义两处不一致（一处是"允许不对称分栏"，另一处是"鼓励 1–3 列空白"） |
| B6 | §3.2 路由表 | `flywheel.md`、`value_chain.md`、`system_diagram.md` **没出现在路由表里**，模型永远不会读到它们（属于孤儿文件） |

> [!TIP]
> B2 的根治办法：SKILL.md 里**不要写任何"哪些风格开启了 X"**，只描述 token 本身的语义，以风格文件里的 token 为准。

---

## 2. SKILL.md 可精简项（按收益排序）

### 2.1 重复规则合并（高收益，零风险）

同一条规则在多处重复，各处措辞还略有不同，这会**主动诱发不一致**：

| 规则 | 出现位置 | 建议 |
|:---|:---|:---|
| 24×24 Grid 定义 | §2.1、§5.1、§5.2 CSS | 删掉 §5.1，只保留 §5.2 的 CSS |
| `body` 禁止写布局属性 | §5.2 注释、§5.3、Phase 1「CSS Scoping」 | 只留一处 |
| `:root` 变量 / 脚本自动加作用域 | §5.2.1、§5.3、Phase 1 | 只留一处 |
| 零空偏 strict/relaxed/off | §2.2、§5.2.1、G07 | 只在 §2.2 定义一次，G07 只写"按 §2.2 判定" |
| allow-z-overlap | §5.2.1、G01 | 同上 |
| 字号一致 / max-contrast-ratio | §4.1、G08、Anti-pattern | 只在 §4.1 定义 |
| 组件 data-* 契约 | §3.3、C-SYS-00、每个组件文件的 §2 和 §6 | §3.3 压缩成 1 行 |
| Blueprint 🔴 字段约束 | Blueprint 约束表、Phase 1 第 1 条 | 删掉 Phase 1 里的复述 |

**预计减少：约 60–80 行**

### 2.2 场景化内容下沉到 references（高收益）

| 内容 | 当前行数 | 触发频率 | 建议 |
|:---|:---:|:---|:---|
| §5.4 生图 + Phase 1.0 尺寸预检 + `image_prompts.json` 迭代规则 | 约 75 | 仅在有配图时 | → `references/workflow/image_generation.md`，SKILL 里只留"有配图时必须读取" |
| Phase 0 Blueprint（触发表、格式、列说明、交互、约束） | 约 75 | 仅 >5 页时 | 主文件保留**触发表 + 表头示例**（约 15 行），其余 → `references/workflow/blueprint.md` |
| `allow-rotation` 整块（CSS + ✅/❌ 清单） | 约 28 | 仅 3 个风格 | → archetype 或各风格文件 |
| `allow-z-overlap` ✅/❌ 清单 | 约 15 | 仅 5 个风格 | 同上 |

**预计减少：约 150 行**

### 2.3 低信息量文字（中收益）

- **§1 Role/Profile**："Elite Multi-Style Slide Architect / 顶级架构师" 这类人设描述对输出几乎没有影响，可以压成 1 行。
- **§3.1 内联组件表**："默认驻扎于 Body 沙盒的列切块中"连续重复 3 次 → 合并成一句。
- **Blueprint 列说明表**里的"用户修改示例"一列是写给人看的，不是写给模型的，可以删掉。
- **Phase 1 交付话术示例**（L449–457，带 emoji 的整段模板）→ 改成 3 条要点即可；顺带一提，§8 禁止 emoji，这里却在示范 emoji 话术。
- **§4.2 风格表**里的 `design-variance` 列：整个仓库里没有任何规则/脚本消费这个数值，只有一句"off 为高 variance 保留"。建议删掉，或者明确它的用途。
- **§3.4 密度描述**和每个组件文件的「Density Modes」有重叠，可以压成一张 3 行表。
- **"Phase 1.0 跳过等同严重违规"**、**"这不是可选建议"**这类强调语气用得太多，满篇 MUST 会稀释真正关键的约束，只在 3–5 条硬约束上保留即可。

**预计减少：约 40 行**

---

## 3. references/ 可精简项

### 3.1 组件文件（10 个，结构相同）
- **§2 Contract 和 §6 Styling Hooks 重复**：两节都列了 `data-component / data-slot / data-variant`，可以合并成一节。
- **QA 第 1 条（C-XXX-01 "是否声明 data-component"）**和 SKILL 里的 C-SYS-00 完全重复，10 个文件都可以删掉。
- 「When Not to Use」里的路由铁律和 SKILL §3.2 的路由铁律重复。建议**以组件文件为准**，SKILL 只保留一行表格。

### 3.2 风格文件
- 「Global Primitives」的文字描述和 JSON token 有重复（例如 business：文字写"严禁圆角"，`forbidden-patterns` 里有 `border-radius`，`card-radius` 又是 `0px`），可以只保留 token 加一句话的理由。
- `sakura_chroma.md`（11 KB）、`editorial_luxury.md`（10 KB）里的大段 CSS Contracts 属于风格特有的"组件"，可以保留，但值得检查是否有和 token 重复的变量定义。

### 3.3 archetypes
- `bento.md` 只有 594 B，可以考虑并入 `grid.md`，或者直接写进 SKILL 的一行说明，少读一次文件。
- `grid.md` 里的出血（Full-Bleed）规则和 Phase 1.0 的"出血时 inner = 1280×720"有交叉，建议统一放在 grid.md。

---

## 4. 仓库 / 分发层面

| 项 | 建议 |
|:---|:---|
| `scripts/editor.js`（31 KB，Tweakpane 旧版编辑器） | **没有任何地方引用**（SKILL 和 README 都用的是 `scripts/editor/index.js`），看起来是遗留死代码，可以删 |
| `gallery/`（约 60 MB PNG） | 用户按 README "复制整个目录"安装时会一起拷进 skill 目录。建议移到仓库根目录的 `docs/`，或者从 skill 发布包里排除 |
| `scripts/.DS_Store`、`references/.DS_Store` | 已被 git 跟踪，删掉并加入 `.gitignore` |
| `scripts/editor/dist/vite.svg` | Vite 模板残留，可以删 |
| 路径不一致 | SKILL 里写的是 `node slide-creator/scripts/...`，README 写的是 `node scripts/editor/index.js`，建议统一 |

---

## 5. 建议的精简后 SKILL.md 骨架

```text
1. 一句话定位 + 核心原则 (5 行)
2. 物理层：24x24 栅格 + 零空偏 + .slide 基础 CSS + 根节点契约 (~45 行)
3. 组件路由表（内联 + 外部 13 个，含 flywheel/value_chain/system_diagram）(~30 行)
4. 风格表 + Token→CSS 映射（palette/typography/surface/layout/density）(~45 行)
5. 工作流
   Phase 0 Blueprint：触发表 + 表头 → 详见 references/workflow/blueprint.md (~15 行)
   Phase 1 生成：工作区/命名/Grid Math 注释/build/editor/交付 3 要点 (~30 行)
     有配图 → 读 references/workflow/image_generation.md
   Phase 2 QA：跑 inspector → G01–G10 + 组件 C-xxx → 修复策略 (~40 行)
6. Anti-Patterns (~10 行)
```

## 6. 建议执行顺序

1. **修 B1–B6**（尤其是 B1 文件损坏和 B6 孤儿组件）
2. 合并 §2.1 的重复规则
3. 拆出 `image_generation.md`、`blueprint.md`
4. 清理组件文件的重复段落
5. 清理仓库（editor.js、gallery、.DS_Store）


---

# Part 2：结合最新模型能力的二次评估


> [!NOTE]
> 判断标准：一条规则如果是在**弥补旧模型的短板**（不会算坐标、会写溢出、审美不稳），现在大多可以删；如果是在**定义产品差异化**（风格辨识度）、**兜住工程契约**（打包脚本 / 编辑器依赖的结构），或者**补模型的盲区**（看不到渲染结果），就保留。

一个关键事实：仓库里**没有任何脚本消费 `data-component` / `data-slot` / `data-variant` / `data-density`**（inspector、build、editor 都 grep 不到）。这套"语义属性契约"目前只是写给模型看的，没有下游用途。

---

## 1. 组件示例代码：还需要这么详细吗？能否交给模型的 SVG 能力？

**结论：示例代码可以大幅压缩（约 70%），但不建议"全部交给 SVG"。改成"SVG 画几何 + HTML 放文字"的混合约定。**

### 现状
每个组件文件 5–10 KB，固定 8 段结构，其中真正有信息量的只有 3 段：

| 段落 | 价值 | 处理 |
|:---|:---|:---|
| When to Use / Not to Use（路由） | **高**：模型自己不会知道"线性路线图别用 Staircase"这类团队约定 | 保留 |
| 不可变约束 + Failure Modes | **高**：沉淀的是踩坑经验（台阶单调递增、上下列对齐、弧线不压字） | 保留，合并成一个列表 |
| Component Contract / Styling Hooks | 低：两段互相重复，而且 `data-*` 没有消费方 | 合并后只剩 1–2 行 |
| Creative Freedom | 低：列出的变体模型本来就会 | 压成一行"可选变体" |
| Density Modes | 中：和 SKILL §3.4 重复 | 压成一行 |
| **HTML Exemplar（内联 style 骨架）** | **低，而且有副作用**：骨架里有 `grid-column: 1/span 24`、`height: 160px` 这类硬编码，模型会照抄，压制多样性，还和风格冲突 | **删除或换成更短的结构骨架** |
| **flywheel 坐标查找表 / 三角函数公式**（约 60 行） | **对新模型基本没价值**：用 SVG `rotate()` 或直接算三角函数都没问题 | 删除 |
| QA 清单 | 和约束段重复 | 删除，由约束段兼任 |

### SVG 能力的边界（为什么不建议纯 SVG）
现在的模型画漏斗、金字塔、飞轮、2×2 矩阵、系统架构图的几何部分已经很可靠。但纯 SVG 有三个工程问题：
1. **文字不能自动换行**：`<text>` 不会 reflow，中文长句要手动拆 `<tspan>`，内容一改就错位。
2. **可编辑性**：可视化编辑器以 DOM 文本节点为单位编辑，SVG 内的文字大概率编辑不了（需要确认 `editor/dist` 的实现）。
3. **主题一致**：SVG 里写的 `fill="#xxx"` 很容易绕过 CSS 变量，造成色彩漂移。

**推荐约定（写在 SKILL.md 里一条即可）**：
> 几何图形（弧线、箭头、梯形、台阶、连线）用内联 SVG 或 CSS `clip-path` 绘制，颜色只用 `var(--*)`；所有文字使用 HTML 元素，并通过绝对定位或 grid 叠放在图形上。

### 组件文件的目标模板（每个约 25–40 行）
```markdown
# FUNNEL
## 何时用 / 何时不用      ← 路由，含与相邻组件的区分
## 硬约束                 ← 5–8 条不可违反的规则（含原 Failure Modes）
## 可选变体               ← 一行
## 结构提示（可选）       ← ≤10 行的语义骨架，不带内联 style、不带坐标
```

### 组件要补全（按你的要求）
- 把 `FLYWHEEL`、`VALUE_CHAIN`、`SYSTEM_DIAGRAM` 加进 §3.2 路由表，并补上路由铁律（比如"循环增强 → FLYWHEEL，不要用 PROCESS_FLOW 的 loop 变体"）。
- 组件文件变轻之后，加组件的成本很低。可以考虑补上高频但目前没有的：**KPI 大数字卡**、**对比（Before/After、A vs B）**、**引言 / 金句页**、**议程 / 目录页**。这几类页面占比很高，目前全靠模型自由发挥，风格最不稳定。

---

## 2. 脚本检测还有必要吗？

**结论：有必要，但要换检测方式。现在的数值报告对新模型帮助不大；最大的盲区是"模型看不到渲染结果"，应该改成截图 + 少量硬指标。**

### 现状
[simple_layout_inspector.js](file:///Users/lucas.huang/code/slide-creator-skill/scripts/simple_layout_inspector.js) 用 puppeteer 输出三类数据，而且"不做判定"：
- **Overflow**：有用，这是模型靠读代码最难预判的问题。
- **Overlap**：噪音大，需要写排除规则（代码里已经有针对 clip-path 的特判），装饰层叠、徽章、水印都会被报出来。
- **Whitespace**：容器底部留白超过 20px 就报，基本是噪音。

结果就是：报告给模型一堆需要"自行裁决"的数字，SKILL 又为此写了 G01/G02/G06 三段裁决规则。

### 建议
现在的模型都是多模态，**直接看截图比读数字报告准确得多**，G03–G10 这些"纯视觉"规则也只有看图才能真正判断。puppeteer 已经是依赖，改造成本很低：

| 保留 / 新增 | 内容 |
|:---|:---|
| ✅ **新增：逐页截图** | 每页输出 `qa/slide_XX.png`，模型在 QA 阶段逐张查看 |
| ✅ 保留：硬指标（只报确定性问题） | ① 文字被裁切（`scrollHeight > clientHeight` 且 `overflow:hidden`）；② 元素超出 1280×720 画布；③ 字号 < 12px；④ 图片加载失败 / 404 |
| ❌ 删除 | Overlap 数据、Whitespace 比例，以及 SKILL 里配套的 G01 / G06 裁决规则和 `max-whitespace-ratio` token |

QA 规则也随之简化：**"脚本报的硬错误必须修 + 看截图按视觉清单审一遍"**，原来的 10 条 G 规则可以合并成约 5 条视觉检查项。

> [!TIP]
> 截图也可以放进 Phase 1：生成完先自检一遍截图再交付，很多问题根本不用等用户触发 Phase 2。是否打破现在"生成 / QA 两阶段严格分离"的设计，需要你决定。那条规则（"不能在一个回合里既写代码又做 QA"）也属于针对旧模型的限制。

---

## 3. 网格系统等 slide 预设还有必要吗？

**结论：把"画布与工程契约"和"排版方法论"分开。前者必须保留；后者（24×24 强制网格、零空偏、Grid Math）大部分可以删。**

### 必须保留（工程契约，脚本依赖）
| 预设 | 原因 |
|:---|:---|
| 固定画布 1280×720 + `overflow: hidden` | 打包、演示、打印、截图全链路都依赖 |
| 每页只有一个根 `<div class="slide">` | `build_presentation.js` 靠它注入作用域 ID |
| `:root` / `body` 的书写约定、禁止手写 ID 前缀 | 脚本会把 `:root`/`body` 重写为 `#slide-xx`，写错会导致组装后样式崩溃 |
| `box-sizing: border-box` | 防止 padding 撑破画布 |
| 自包含 HTML | 分发需要 |

### 建议删除或降级（排版方法论，旧模型的拐杖）
| 预设 | 判断 |
|:---|:---|
| **24×24 网格强制** | 新模型用 flex / grid / 自定义模板就能排出对齐良好的版面。强制 24 行的副作用很明显：gap 一大，每行只剩 2–3px（SKILL 自己也承认这点），于是又不得不加 Gap 修正公式、Grid Math 注释来补救，是一个"为了规则而产生规则"的链条。**建议降级为推荐**：`build_presentation.js` 里默认的 `repeat(24, 1fr)` 可以保留作为默认值，但允许每页覆盖成 `grid-template-areas` 或 flex。 |
| **Grid Math CoT 注释**（每页必须写"span 加起来 = 24"） | 删除。纯粹的旧模型 CoT 拐杖。 |
| **零空偏（strict / relaxed / off）+ G07** | 删除。"边缘必须闭合"本质是在用规则模拟对齐感，新模型直接看截图判断对齐更好。 |
| **图片有效像素推算公式 + Phase 1.0 预检表** | 删除。改成：图片容器用 CSS `aspect-ratio` 或固定区域加 `object-fit: cover`，生图时选生图工具支持的最接近比例（1:1 / 4:3 / 3:2 / 16:9 / 9:16 等）。推算公式依赖"生图工具支持任意尺寸"这个前提，很多工具其实并不支持。 |
| **`data-*` 语义属性契约 + C-SYS-00** | 没有消费方，建议删除；如果将来做 PPTX 导出再加回来。 |
| **对半跳跃调参、动态字号填充**这类调参技巧 | 删除，模型自己会调。保留**字号下限**（正文 ≥ 12–14px）这一条硬约束即可。 |
| 密度（low / medium / high） | **保留概念**，用于 Blueprint 沟通；去掉和 gap token 的绑定。 |

---

## 4. 大量的布局风格内容还有必要吗？

**结论：风格是这个 skill 的核心差异化，必须保留；但要把"伪精确的布局 token"换成"视觉签名 + 一页真实示例"。**

### 拆开来看风格文件里的内容
| 内容 | 价值 | 处理 |
|:---|:---|:---|
| 视觉哲学（4 条） | 高：定调 | 保留 |
| **palette / 字体 / external-fonts / surface** | **高**：这是"像不像这个风格"的决定因素，模型不可能凭空猜对色值 | 保留，可以直接写成一段 `:root` CSS，省掉"Token → CSS 映射"这一步翻译 |
| **签名元素**（sakura 的 VU 均衡器 / JIS 印章，editorial_luxury 的纸纹 / 角标，sketch 的手绘边框） | **高**：辨识度来源，CSS 写法不直观 | 保留，而且是最值得保留的部分 |
| Global Primitives 禁忌（严禁圆角、严禁纵向表格线……） | 高 | 保留，和 `forbidden-patterns` 合并去重 |
| **layout token**：`archetype` / `zero-gap-enforcement` / `allow-asymmetric-columns` / `allow-z-overlap` / `allow-rotation` / `design-variance` | **低**：用 7 个布尔或枚举值去描述"布局气质"，SKILL.md 还得花约 100 行解释每个开关的含义，而且已经出现了不一致（见上一份报告 B2） | **删除**，改成每个风格 1–2 句自然语言，比如 Swiss："不对称分栏、可以用竖排标签和小角度倾斜、允许标题压图"。新模型理解这种描述的效果好于理解开关。 |
| `typography.max-contrast-ratio`、`density-budgets.max-whitespace-ratio` | 低：只服务于被删掉的数值 QA | 删除 |
| `chart-rules` / `component-overrides` | 中 | 保留，但只写和默认值不同的部分（目前 flywheel 的 override 写得过细） |
| `references/archetypes/`（grid.md / bento.md） | 低 | 删除目录。出血规则移到 SKILL.md（约 10 行），bento 写成相关风格的一句话描述 |

### 最有价值的新增：一页 few-shot
对新模型来说，**一页完整的、风格正确的 HTML 示例，比 100 行 token 说明更能锁定风格**。`gallery/styles/*/index.html` 里已经有现成素材：每个风格挑一页最具代表性的（约 3–5 KB）放进风格文件。示例里同时用到了 palette、字体和签名元素，模型能直接看到"组合起来是什么样"。

> [!WARNING]
> few-shot 的副作用是模型会照抄版式。示例前要标明："仅示范视觉语言，版式需要根据内容重新设计。"

### 风格文件目标模板（每个约 60–120 行）
```markdown
# Style: Swiss Editorial
## 视觉哲学        ← 3–4 条
## 布局气质        ← 1–2 句自然语言（替代全部 layout token）
## 主题变量        ← 直接给 :root { ... } 和字体 <link>
## 签名元素        ← 风格特有的 CSS 片段
## 禁忌            ← 合并 primitives 和 forbidden-patterns
## 参考页          ← 一页真实 HTML（标注"只学视觉语言"）
```

---

## 5. 汇总：改造后的体量预估

| 部分 | 现在 | 改造后 |
|:---|:---|:---|
| SKILL.md | 516 行 | **约 150–200 行**（工程契约 + 路由 + 工作流 + 视觉 QA） |
| 组件文件 | 10 个 × 75–230 行 | 13–17 个 × 25–40 行（数量变多，总量变少） |
| 风格文件 | 10 个，约 50% 是 token 和说明 | 10 个，加上 few-shot 后总量持平，但信息密度更高 |
| archetypes/ | 2 个 | 删除 |
| inspector | 数值报告 | 截图 + 4 项硬指标 |

## 6. 需要你拍板的点

1. **24×24 网格**：完全降级为"推荐"（允许每页自定义布局）？还是保留为默认、只删除 Grid Math 和零空偏？
2. **QA 时机**：是否允许 Phase 1 生成后先看截图自检再交付（打破现在"生成 / QA 严格分离"的设计）？
3. **`data-*` 属性**：确认近期没有 PPTX 导出计划的话，就删掉？
4. **新增组件**：KPI 卡、对比、金句、议程，要哪些？
