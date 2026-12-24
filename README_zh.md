English | [简体中文](README_zh.md)

# Slide Creator Skill

Slide Creator skill 用于将Markdown文本直接转化为格式工整、排版专业的幻灯片网页。告别繁琐的手动排版，让 AI 为你搞定一切结构与美化工作。

## ✨ 核心能力

- **长文稿先出蓝图**：超过 5 页，或你要求先看规划时，AI 会先给一页一行的蓝图表。更短的文稿直接生成。
- **AI 图片生成集成**：需要封面配图或者概念示意图？技能会自动探测可用的 AI 生图工具（内置工具或你自己的自定义脚本），并主动询问你使用哪种方式。生成的图片 Prompt 会持久化保存在 `image_prompts.json` 中，后续编辑时可以完美继承原始画风。
- **强大的组件库 (Components)**：打破单调的纯文本，内置矩阵 (Matrix)、漏斗 (Funnel)、流程树 (Process Flow)、阶梯式 (Staircase) 等商业报告中高频使用的十几款核心排版组件。AI 会根据你的大纲语境自动调配。
- **自动版式检查**：组装后，巡检器按 1280×720 截图，并标出文字裁切、画布外溢、可见文字低于 12px 和加载失败的图片。留白过大只警告，不判失败。AI 会在交付前自行修好硬错误。
- **多种视觉风格**：精选 7 套正交视觉体系——商务经典与行研（Business）、现代科技双模态（Modern Tech）、现代杂志出版（Editorial）、蔚来工程（NIO）、点阵工程图（Vals）、复古日系目录（Sakura Chroma）与手绘白板（Sketch）。
- **全出血封面**：封面、封底，以及明确要求沉浸的页面会去掉内边距，让图片贴边。
- **WYSIWYG 交互式可视化编辑器**：内置本地可视化编辑器（基于 Tweakpane 与 Node.js 服务器），支持在浏览器中实时微调文案、字号、颜色和布局，修改结果会自动写回本地 HTML 文件。现已内置 `@media print` 打印/PDF 导出支持。

---

## 🎨 支持的视觉风格与展示案例

以下是技能内置的 7 套正交风格与最新 2x Retina 实测画廊，全部规范见[风格矩阵](SKILL.md#4-视觉风格矩阵)。整套画廊完整展示了 **8 大整页版式（`L1–L8`）** 与 **10/10 全部核心逻辑组件**：
- **整页版式（`L1–L8`）**：`L1` 全出血封面（Modern Tech / Business / Editorial / NIO）· `L2` 左右分栏半出血（Modern Tech / Business / Sakura / NIO）· `L3` KPI+表格（Business / NIO）· `L4` 62/38 图表（Modern Tech）· `L5` 三支柱（Business / Editorial）· `L6` 路线图与护栏（Business）· `L7` 不对称 Bento（Modern Tech / Sakura / Sketch）· `L8` 杂志 60/40（Editorial）
- **10 类逻辑组件全覆盖**：`CHART`（折线/频响/热力图）· `FLYWHEEL` 闭环飞轮（Modern Tech 图 4）· `VALUE_CHAIN` 价值链（Business 图 3）· `STAIRCASE` 进阶阶梯（Editorial 图 3）· `TIMELINE` 时间轴（Editorial 图 4）· `PYRAMID` 分层金字塔（Sakura 图 3）· `FUNNEL` 转化漏斗（Sketch 图 2）· `PROCESS_FLOW` 流程看板（Sketch 图 3）· `MATRIX` 战略矩阵（Business 图 4 / Sketch 图 4）· `SYSTEM_DIAGRAM` 系统架构（Vals 图 1）

### 1. Modern Tech (现代科技双模态风)
> 原生支持 Light / Dark 双模态，融合 Apple Keynote 空间张力、Linear 1px 镜面发丝精度、Dieter Rams 暖工业克制与北欧暖白留白；提供 5 套画布色温 × 6 组全变量焦点色与中英双语西文字体栈。
>
> [离线 HTML 示例](gallery/styles/modern_tech/index.html) · [风格规范](references/styles/modern_tech.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_1.png"><img src="gallery/styles/modern_tech/slide_1.png" alt="Modern Tech 深曜石双色调 Keynote 封面" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_2.png"><img src="gallery/styles/modern_tech/slide_2.png" alt="Modern Tech 浅灰雪花底 Bento 核心能力网格" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_3.png"><img src="gallery/styles/modern_tech/slide_3.png" alt="Modern Tech 深色 62/38 性能延迟曲线与差值徽标" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_4.png"><img src="gallery/styles/modern_tech/slide_4.png" alt="Modern Tech 浅白 × 深曜石左右分栏半出血四节点闭环飞轮" width="100%" /></a></td>
  </tr>
</table>

### 2. Business (商务经典与行研白皮书风)
> 麦肯锡出版级战略与研报权威：宋体/Georgia 衬线结论标题、油墨感行业色板、单焦点色克制、金融级发丝表格、左右分栏半出血对比与高密行研贴身论述。反卡片、反眉标只约束本风格。
>
> [离线 HTML 示例（科技钴蓝）](gallery/styles/business/index.html) · [金融酒红](gallery/styles/business/finance.html) · [消费赤陶](gallery/styles/business/consumer.html) · [风格规范](references/styles/business.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/business/slide_1.png"><img src="gallery/styles/business/slide_1.png" alt="深海军蓝封面与竖线 KPI 带" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/business/slide_2.png"><img src="gallery/styles/business/slide_2.png" alt="KPI 指标带与金融级发丝表格" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/business/slide_4.png"><img src="gallery/styles/business/slide_4.png" alt="Business 五环节箭头价值链与 L6 Harvey Balls 落地护栏" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/business/consumer_matrix.png"><img src="gallery/styles/business/consumer_matrix.png" alt="Business 消费赤陶右浅灰半出血区域扩张气泡矩阵" width="100%" /></a></td>
  </tr>
</table>

### 3. Editorial (现代杂志与瑞士网格出版风)
> 融合瑞士国际主义不对称网格秩序与 *Monocle / Kinfolk* 现代独立杂志美学：微暖纸白底、经典衬线巨幅展示标题（斜体点睛）× 精密无衬线正文、1px 发丝结构线与印刷校样角标。
>
> [离线 HTML 示例](gallery/styles/editorial/index.html) · [风格规范](references/styles/editorial.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_1.png"><img src="gallery/styles/editorial/slide_1.png" alt="Editorial 深炭墨全出血刊物封面" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_2.png"><img src="gallery/styles/editorial/slide_2.png" alt="Editorial 60/40 不对称叙事与建筑比例校样框" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_3.png"><img src="gallery/styles/editorial/slide_3.png" alt="Editorial 四阶空间工艺演进阶梯图" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_4.png"><img src="gallery/styles/editorial/slide_4.png" alt="Editorial 2018-2026 建筑材料演进时间轴与编者按" width="100%" /></a></td>
  </tr>
</table>

### 4. NIO (蔚来工程风)
> 北欧极简留白 × 精密车载 HUD 秩序：冰川白底 Mode A 工程页配晴空青蓝、纯粹直角、无页脚分割线，结合 Mode B 深空黑天际线页与 Mode A × Mode B 左右分栏半出血对比。
>
> [离线 HTML 示例（Banyan 智驾）](gallery/styles/nio/index.html) · [四代换电站与调峰](gallery/styles/nio/swap.html) · [风格规范](references/styles/nio.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_1.png"><img src="gallery/styles/nio/slide_1.png" alt="NIO Mode B 天际线封面与遥测指标" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_2.png"><img src="gallery/styles/nio/slide_2.png" alt="NIO Mode A 遥测带与状态点门禁表" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_3.png"><img src="gallery/styles/nio/slide_3.png" alt="NIO 左右分栏半出血时延瀑布图" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_4.png"><img src="gallery/styles/nio/slide_4.png" alt="NIO Mode B 天际线过渡页" width="100%" /></a></td>
  </tr>
</table>

### 5. Vals (点阵工程图)
> 宋体标题与墨绿网点图解左对齐，标题前默认不放图标。可选的像素图标仅用于局部强调。示例取材于 [Vals AI 的手写语言模型实验](https://www.vals.ai/research/hand-built-language-model)，六页中文图解均用内联 SVG 重绘。
>
> [示例目录](gallery/styles/vals/index.html) · [手写一个语言模型](gallery/styles/vals/slides.html) · [风格规范](references/styles/vals.md) · 调用示例：「用 Vals 风格把这份实验记录做成中文幻灯片。」
>
> [城市入夜后，哪里还在发热？（模拟数据）](gallery/styles/vals/urban-heat.html) · [社区雨水花园渗滤试验（模拟数据）](gallery/styles/vals/rain-garden.html) · [整页范例与图表画法](references/styles/vals.md#6-标准参考页)

按风格规范复制完整单页 HTML/CSS 范例。折线、横条、哑铃和热力图按该规范手绘静态 HTML、CSS 与内联 SVG，再走通用组装。输出 HTML 可单独离线打开，不需要图表脚本。

```bash
node scripts/build_presentation.js --in scratch/rain-garden --out scratch/rain-garden.html --title "社区雨水花园渗滤试验"
```

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_1.png"><img src="gallery/styles/vals/slide_1.png" alt="模型拆解图" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_2.png"><img src="gallery/styles/vals/slide_2.png" alt="预测成本变化" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_3.png"><img src="gallery/styles/vals/slide_3.png" alt="非零权重分布" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_4.png"><img src="gallery/styles/vals/slide_4.png" alt="静默计算纸带" width="100%" /></a></td>
  </tr>
</table>

### 6. Sakura Chroma (复古日系目录风)
> 致敬 1980 年代日本音频器材目录与印刷手册：奶油细网点纸底、深焙咖啡墨排版、硬切六色彩虹带、JIS 质检印章、实色硬投影主卡与深墨反白说明书规格表。
>
> [离线 HTML 示例](gallery/styles/sakura_chroma/index.html) · [风格规范](references/styles/sakura_chroma.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_1.png"><img src="gallery/styles/sakura_chroma/slide_1.png" alt="Sakura Chroma 复古音频目录海报封面" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_2.png"><img src="gallery/styles/sakura_chroma/slide_2.png" alt="Sakura Chroma 实色硬投影主卡与 12 段 VU 电平表" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_3.png"><img src="gallery/styles/sakura_chroma/slide_3.png" alt="Sakura Chroma 深焙咖啡墨半出血三层声学架构金字塔" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_4.png"><img src="gallery/styles/sakura_chroma/slide_4.png" alt="Sakura Chroma 器材说明书反白规格表与频响曲线" width="100%" /></a></td>
  </tr>
</table>

### 7. Sketch (手绘白板与工作坊风)
> 米白点阵手账纸面、不规则手绘便签卡、实色硬投影、和纸胶带、荧光划重点以及手绘内联 SVG 流程箭头与 2×2 优先级矩阵，专为设计冲刺与创意工作坊打造。
>
> [离线 HTML 示例](gallery/styles/sketch/index.html) · [风格规范](references/styles/sketch.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_1.png"><img src="gallery/styles/sketch/slide_1.png" alt="Sketch 点阵手账设计冲刺封面" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_2.png"><img src="gallery/styles/sketch/slide_2.png" alt="Sketch 不对称便利贴网格与手绘四层结账转化漏斗" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_3.png"><img src="gallery/styles/sketch/slide_3.png" alt="Sketch 四步紧凑手绘流程看板" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_4.png"><img src="gallery/styles/sketch/slide_4.png" alt="Sketch 2x2 手绘白板优先级矩阵" width="100%" /></a></td>
  </tr>
</table>

---


## 🖥️ WYSIWYG 交互式可视化编辑器

Slide Creator 现在内置了本地可视化编辑器，极大地缩短了 AI 生成与人类个性化微调之间的距离。

![WYSIWYG 交互式可视化编辑器](gallery/editor_screenshot.png)

### 编辑器核心功能：
- **实时元素微调**：点击幻灯片上的任意元素（段落、列表、卡片、背景图等），即可在右侧面板实时调节字号、边距、颜色、对齐、边框以及网格尺寸。
- **直观文本修改**：在内容区域的文本框中直接编辑文案，幻灯片会即时自适应排版。
- **全局与局部控制**：支持局部覆盖（内联样式）、全局 CSS 类覆盖，或直接调整全局 CSS 变量（如主题色调代币）。
- **文件自动同步**：通过快捷键 `Ctrl+S` 或点击保存按钮，可将修改直接写回本地 HTML 文件。
- **PDF 导出**：内置演示与导出工具，支持将幻灯片一键输出为 PDF。

### 启动编辑器方式：
在生成并组装好幻灯片文件后，在终端中执行以下命令启动本地编辑器服务：
```bash
node scripts/editor/index.js <组装后的HTML文件路径>
```
服务启动后会自动在浏览器中打开 `http://localhost:5173`。

---


## 🛠 开箱即用与环境依赖

- **Node.js**: 本地需安装 Node.js (v18+) 以执行打包与检测脚本。
- **NPM Modules**: 需要 `jsdom`、`css-tree` 以及 `puppeteer`。

打开终端并进入项目根目录，通过以下 npm 命令安装所需依赖：

```bash
npm install
```

## 🚀 安装与使用方法

如果你的交互型 AI 原生支持指令式安装：

```bash
npx skills add exceedhl/slide-creator-skill
```

### 方式二：直接复制目录 (Direct Copy)

1. 下载或 Clone 本项目。
2. 将解压出的整个 `slide-creator-skill` 文件夹，直接复制搬运到你工程空间里的 Agent 技能目录（例如 `.agents/skills/` 之下）。
3. Agent 会在上下文中自动识别到 `SKILL.md` 的存在并自主加载这套排版工具能力。

---

### Prompt 触发示例

**场景一：全新生成一整套幻灯片**
把长文/调研扔给 AI，附加 Prompt：
> “使用你本地的 slide-creator-skill 帮我把这份市场进入策略生成 12 页左右的slide deck。使用 Business 风格模板。”

AI 会按照 `SKILL.md` 逐页生成自包含 HTML，再组装、自检并打开编辑器。

**场景二：启动脚本防边界溢出纠错 (QA Mode)**
当肉眼观察到某页排版的文字太多被挤压时：
> “检查并迭代优化”

