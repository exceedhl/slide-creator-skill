---
name: slide-creator
description: "把 Markdown 或非结构化文本做成自包含的多风格 HTML 幻灯片。当用户要求制作、生成幻灯片、PPT、演示文稿时使用。"
---

# Slide Creator

## 1. 核心定位

将非结构化文稿转化为具备商业出版级美感的自包含 HTML 幻灯片。
- **架构原则**：单页独立开发，脚本无损组装；几何图形采用内联 SVG，文字段落保留在 HTML DOM。
- **三层正交参考体系**：
  1. **视觉风格**（`references/styles/*.md`）：定义色板、字阶、材质、禁忌与标志性工艺。
  2. **整页版式**（`references/layouts.md`）：定义 1280×720 画布的跨风格空间骨架（全出血、左右分栏半出血、KPI 指标带、62/38 非对称、三支柱、Bento 等）。
  3. **局部组件**（`references/components/*.md`）：定义图表、矩阵、流程、飞轮等局部逻辑图形及 SVG 防碰撞铁律。
- **上下文纪律**：选定设计风格后，必读对应 `styles/*.md`；需要整页空间骨架或分栏半出血时读 `references/layouts.md`；涉及复杂图表或逻辑图时读 `components/*.md`。生成只依据本技能内的规范与范例，不把画廊成品或外部原图当作模板。
- **数据口径**：数据页脚注写来源、单位和样本范围。不能精确复原的数据标明示意；缺数据就画机制，不编造数值或曲线。

## 2. 画布与容器契约

- **画布规范**：物理尺寸锁死 **1280×720px**，`<body>` 内唯一根容器必须为 `<div class="slide">`。
- **CSS 作用域**：单页 CSS 变量声明在 `:root`，根节点状态使用 `.slide.cover`。组装脚本会自动将 `:root` 改写为 `#slide-XX` 局部作用域，禁止手动给样式硬编码 `#slide-*` 前缀。
- **三明治流式骨架**：默认推荐使用纵向三明治流式结构。主内容区必须设置 `min-height: 0`，防止子元素由于内容膨胀撑破 720px 画布。

```css
.slide, .slide *, .slide *::before, .slide *::after { box-sizing: border-box; }
.slide {
  width: 1280px; height: 720px; overflow: hidden; position: relative;
  display: flex; flex-direction: column; padding: 48px 56px; gap: 20px;
  background: var(--bg-base); color: var(--text-main);
  font-family: var(--font-family);
}
.slide-header, .slide-footer { flex: 0 0 auto; position: relative; z-index: 1; }
.slide-main { flex: 1; min-height: 0; position: relative; z-index: 1; }
```

- **整页版式与出血骨架**：详细 CSS 原型与安全边距/页脚对齐契约见 [references/layouts.md](references/layouts.md)（涵盖 L1 全出血封面/过渡、L2 左右分栏半出血、L3 KPI 带+双栏、L4 62/38 非对称、L5 三支柱、L6 路线图+护栏、L7 Bento 英雄卡、L8 杂志 60/40）。开启全出血或分栏半出血时覆盖为 `.slide { padding: 0; gap: 0; }`，各内容栏自身保留安全内边距。

## 3. 组件路由索引

简单内容（标题、段落、普通列表、单指标）直接使用语义化 HTML。遇到以下多维逻辑关系时，读取对应参考文件：

| 组件类型 | 适用场景 | 路由防呆（不要误用） |
| :--- | :--- | :--- |
| **CHART** | 数据走势、结构占比、多维横向对比 | 只有 1–2 个离散数字（应放大展示），或无定量关系 |
| **PROCESS_FLOW** | 平级阶段推演、审批流程、因果递进 | 带有明确真实年份（应选 TIMELINE），或纯无序清单 |
| **TIMELINE** | 历史沿革、里程碑、带年份/日期权重的路径 | 无时间刻度的阶段流程（应选 PROCESS_FLOW） |
| **MATRIX** | 交叉维度评估、四象限优先级、九宫格 | 单一维度对比或线性流程 |
| **PYRAMID** | 包含关系、自下而上的基石理论、能力分层 | 平级要素堆叠或无支撑关系的普通递进 |
| **FUNNEL** | 业务漏斗、线索转化、逐级收敛收缩 | 各阶段数量/比例无递减收缩关系的过程 |
| **STAIRCASE** | 成熟度模型进阶、强调高度跃升的能力台阶 | 平级线性路线图（应选 PROCESS_FLOW） |
| **FLYWHEEL** | 生态正向循环、互为驱动因果的业务闭环 | 无法形成闭合回路的单向流程 |
| **SYSTEM_DIAGRAM**| 分层体系结构（SaaS/PaaS/IaaS）、系统依赖 | 流程推演或定量数据分析 |
| **VALUE_CHAIN** | 波特价值链模型、核心业务主干与辅助活动 | 平级要素流水账 |

> **几何与文字分离铁律**：图形与连线一律采用原生内联 SVG，文字内容必须为外置或并排的 HTML 标签，确保浏览器自然换行并适配多语言折行。不要添加 `data-component` 等无下游消费的属性。

## 4. 视觉风格矩阵

用户未指定风格时，根据内容场景推荐其一。每页 HTML 必须完全内嵌当前风格的 `:root` 变量与签名特效。字体本地优先：先用本机已安装且当前风格点名的字体。本机没有时，仅加载该风格写明且已获授权的在线字体；本地已经命中时不要再请求远程字体 CSS。再没有、离线或 CDN 失败时，按风格规范回退到系统字体。不要默认拉取超大字体文件，不要外链未授权的商业字体。离线打开不得依赖网络字体。禁止引入未授权字体，禁止分发字体文件。

| 风格关键字 | 参考文件 | 视觉特征与适用场景 |
| :--- | :--- | :--- |
| **Business** (默认) | `business.md` | 麦肯锡出版级战略权威：宋体/Georgia 衬线 Action Title、油墨感行业色板、单焦点色克制、零阴影去容器化、金融级发丝表格、左右分栏半出血对比。反卡片、反眉标等禁忌只约束本风格 |
| **Research Report** | `research_report.md` | 学术线框分区、高信息密度、图表贴身论述。行研报告、技术白皮书 |
| **Vals**（Vals AI / 点阵工程图） | `vals.md` | 白纸、左对齐京华老宋标题与墨绿网点图解，锈橙标出关键差异。标题默认无前置图标；像素图标可选，仅作局部强调。按[风格规范](references/styles/vals.md)复制完整单页 HTML/CSS 范例。折线、横条、哑铃和热力图按该规范手绘静态 HTML/CSS 与内联 SVG，打开页面不需要脚本。字体本地优先，无需生图 |
| **Soft Structure** | `soft_structure.md` | 银灰底色、纯白卡片、极浅弥散柔影。现代 SaaS、健康科技、创投路演 |
| **Swiss Editorial** | `swiss_editorial.md` | 粗野主义排版、纯黑白加克制纯红、不对称分栏、超大号字体。设计评审、创意提案 |
| **Editorial Luxury** | `editorial_luxury.md` | 暖调纸质噪点、经典衬线标题、60/40 杂志编辑分栏、校样角标。高端品牌叙事、ESG 报告 |
| **Executive Dark** | `executive_dark.md` | 近黑 OLED 深空、1px 细微光边框、宽阔留白。董事会决议、高管年度战略 |
| **Product Launch** | `product_launch.md` | 全出血沉浸底图、80px 巨幅标题、极度精炼文案。科技新品发布、Keynote |
| **Ethereal Glass** | `ethereal_glass.md` | 悬浮毛玻璃质感、内发光折射、克制径向光斑、不对称 Bento。前沿 AI 演讲、实验室展示 |
| **Sketch** | `sketch.md` | 不规则手绘圆角、实色硬偏移投影、纸张点阵、手写排版。创意白板、工作坊头脑风暴 |
| **Sakura Chroma** | `sakura_chroma.md` | 奶油复古纸感、彩虹对角色带、JIS 印章、压缩黑体展示。独立品牌路演、复古产品目录 |
| **NIO** | `nio.md` | 蔚来风格：以晴空青蓝（#00A3A6）为核心，现代无衬线、去容器化、纯粹直角（0圆角）、页脚不加分割线。Mode A 白底工程页约占八成，Mode B 深色全出血过渡页约占两成。日常内部沟通、业务汇报与科技演示 |

## 5. 配图与资产管理

- **比例与适配**：图片容器统一使用标准宽高比（**16:9、4:3、1:1、3:4**）。图片标签严格声明 `width: 100%; height: 100%; object-fit: cover;`。
- **生图探针策略**：涉及配图前，主动询问用户：“本次需要配图，您希望使用：1. 内置生图工具 2. 自定义生图脚本 3. 放弃配图（使用纯 CSS 骨架与色块排版）”。严禁生成虚假的图片链接或死链。
- **提示词持久化**：生成成功的 Prompt 必须持久化记录在当前目录的 `image_prompts.json`。后续修改已存在页面时先读该文件，锁死原有画风前缀与比例。

## 6. 一体化交付与自检流水线

从本技能根目录执行命令。**大于 5 页或用户主动要求先看规划时**，先输出一张结构蓝图表征得确认；5 页及以内或用户指示直接生成时，直接执行：

| Page | 核心标题 | 版式规划 | 推荐组件 | 配图建议 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | 新一代企业智能平台 | 全出血大图封面 | — | 16:9 深色科技质感 |
| 2 | 全球业务闭环链路 | 左右分栏 | FLYWHEEL | — |

### 生产闭环步骤：
1. **逐页独立输出**：每页写入专属工作区 `{YYYYMMDD_HHMMSS}_{Title}/` 下，如 `page_01_cover.html`。
2. **组装并触发自检**：
   ```bash
   node scripts/build_presentation.js --in <工作区> --out <工作区>/<标题>.html --title "<标题>"
   node scripts/simple_layout_inspector.js <工作区>/<标题>.html
   ```
3. **双重质检与静默自愈（DOM 几何检查 + Subagent 视觉多模态审查）**：
   - **第一道防线：Inspector DOM 物理检查（自动化脚本）**：
     - 运行 `simple_layout_inspector.js` 自动拦截硬错误：文字被截断（Truncation）、元素超出画布边界（Canvas overflow）、可见正文低于 12px、图片加载失败。可见正文包括段落、标签、表格单元格和脚注；SVG 内文字不在此列。留白过大只记警告（WARN），不判失败，封面、封底、全出血和风格本身要求的疏朗页尤其如此。
     - 在浏览器的「实际渲染字体」（Rendered Fonts）中检查标题、正文和强调字是否命中当前风格点名的字面。仅检查 CSS 的 `font-weight` 无法发现字体回退。
   - **第二道防线：Subagent 视觉审美审查（多模态审查，杜绝 AI 味）**：
     - Inspector 只能判定代码几何，无法感知设计审美。因此**在必要或复杂 Deck 时，应拉起独立的视觉审查**查看 `qa_slide_XX.png` 截图。
     - Subagent 从独立上下文逐图检视，并先服从当前风格规范。Soft Structure 的卡片、Research Report 的 kicker、Editorial Luxury 的 eyebrow 按各自风格保留。
       - **去卡片化 (De-cardify)**：仅当当前风格禁止卡片时，才避免把内容塞进千篇一律的灰框。
       - **严禁彩条 (Anti-Border-Strip)**：Business 等禁止彩条的风格，不要在卡片、列表项或结论栏使用 `border-left` 彩条。
       - **严禁机械眉标 (Anti-Eyebrows)**：仅当当前风格禁止眉标时，才去掉主标题上方的英文分类标签。
       - **图文水平轴线对齐 (Visual-Textual Alignment)**：插图/图腾无外框自然融入页面；左右图文混排时，左侧图解切线必须与右侧文本模块在横向视觉轴上严格对齐。
       - **层级与呼吸感**：标题视觉锚点是否鲜明？垂直重心是否均衡？避免大面积无意义空洞或密集拥挤。
       - **色彩克制**：是否保持了风格调性与高级感，无高饱和野色。
     - 结合 Inspector 报错与 Subagent 的视觉审查建议，直接修改对应单页 HTML，重新跑组装和检测，直至全盘满意。
4. **启动可视化编辑器并自动唤起浏览器**：
   ```bash
   node scripts/editor/index.js <工作区>/<标题>.html
   ```
   以后台/独立进程运行，自动在默认浏览器中打开 `http://localhost:5173` 供用户即时审阅，并输出合并后 HTML 的绝对路径与编辑器重启命令。

## 7. 严苛禁忌

- ❌ 禁止在组件内使用风格色板外的硬编码 HEX 颜色。
- ❌ 禁止将大段未经提炼的 Markdown 段落直接塞入页面，必须转化为要点（Bullet Points）或视觉模块。
- ❌ 禁止使用 Emoji 替代专业设计图标或流程指示符。
- ❌ 修复布局时，禁止随意硬编码 `margin` 或新增不同风格的阴影/圆角破坏原设计调性。
