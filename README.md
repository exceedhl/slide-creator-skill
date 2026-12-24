[English](README.md) | [简体中文](README_zh.md)

# Slide Creator Skill

Slide Creator is a skill used to convert Markdown text directly into neatly formatted, professionally designed presentation web pages. Say goodbye to tedious manual formatting, and let AI handle all structural and cosmetic work for you.

## ✨ Core Capabilities

- **Blueprint When the Deck Is Long**: For decks longer than five pages, or when you ask to see the plan first, the AI shows a one-row-per-page blueprint before writing HTML. Shorter decks go straight to generation.
- **AI Image Generation Integration**: Need a cover photo or a conceptual diagram? The skill automatically detects available image generation tools (built-in or your own custom scripts) and asks you which to use. Generated image prompts are persisted in `image_prompts.json`, so future edits can perfectly preserve the original art style.
- **Powerful Built-in Components**: Break away from monotonous plain text. It comes with over a dozen core formatting components frequently used in business reports, such as Matrix, Funnel, Process Flow, and Staircase. AI will automatically apply them based on the context of your outline.
- **Automated Layout Check**: After assembly, a layout inspector screenshots each 1280×720 slide and flags clipped text, elements outside the canvas, visible text below 12px, and images that failed to load. Sparse pages get a warning rather than a failure. The AI fixes hard errors before handing the deck over.
- **Visual Styles**: Choose from 7 orthogonal themes: Business, Modern Tech (Apple × Linear × Dieter Rams × Nordic), Editorial (Swiss Grid × Magazine), NIO, Vals, Sakura Chroma, and Sketch.
- **Full-Bleed Cover Layouts**: Cover, closing, and explicitly immersive pages drop the slide padding so images sit edge to edge.
- **Interactive WYSIWYG Editor**: Features a local visual editor (via Tweakpane & Node.js HTTP server) that allows real-time modifications of text, fonts, colors, and layouts directly in the browser, with changes synced back to your local files. Now with built-in print/PDF support via `@media print`.

---

## 🎨 Supported Visual Styles & Gallery

Explore all 7 orthogonal styles below or see the [full style index](SKILL.md#4-视觉风格矩阵). Together, the preview galleries demonstrate **all 8 page layouts (`L1–L8`)** and **all 10 core diagram components**:
- **Layouts (`L1–L8`)**: `L1` Full-Bleed Cover (`Modern Tech`, `Business`, `Editorial`, `NIO`) · `L2` Split-Bleed (`Modern Tech`, `Business`, `Sakura`, `NIO`) · `L3` KPI + Table (`Business`, `NIO`) · `L4` 62/38 Chart (`Modern Tech`) · `L5` Three Pillars (`Business` / `Editorial`) · `L6` Roadmap & Governance (`Business`) · `L7` Asymmetric Bento (`Modern Tech`, `Sakura`, `Sketch`) · `L8` 60/40 Magazine (`Editorial`)
- **All 10 Components**: `CHART` (Line, Frequency, Heatmap/Treemap) · `FLYWHEEL` (`Modern Tech #4`) · `VALUE_CHAIN` (`Business #3`) · `STAIRCASE` (`Editorial #3`) · `TIMELINE` (`Editorial #4`) · `PYRAMID` (`Sakura #3`) · `FUNNEL` (`Sketch #2`) · `PROCESS_FLOW` (`Sketch #3`) · `MATRIX` (`Business #4`, `Sketch #4`) · `SYSTEM_DIAGRAM` (`Vals #1`)

### 1. Modern Tech (现代科技双模态风)
> Native Light & Dark dual-mode system uniting Apple Keynote tension, Linear 1px specular precision, Dieter Rams warm-industrial restraint, and Nordic warm minimalism. Supports 5 canvas tones × 6 accent presets and bilingual EN/ZH typography.
>
> [Offline HTML deck](gallery/styles/modern_tech/index.html) · [Style guide](references/styles/modern_tech.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_1.png"><img src="gallery/styles/modern_tech/slide_1.png" alt="Modern Tech Obsidian Keynote cover with two-tone headline" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_2.png"><img src="gallery/styles/modern_tech/slide_2.png" alt="Modern Tech Apple Cool Light Bento grid with latency micro-visual" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_3.png"><img src="gallery/styles/modern_tech/slide_3.png" alt="Modern Tech Dark 62/38 performance trend chart with delta callout" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/modern_tech/slide_4.png"><img src="gallery/styles/modern_tech/slide_4.png" alt="Modern Tech Light × Obsidian split-bleed 4-node Flywheel diagram" width="100%" /></a></td>
  </tr>
</table>

### 2. Business (商务经典与行研白皮书风)
> McKinsey editorial authority with Songti/Georgia action titles, ink-printed domain palettes, single-focal-point KPIs, hairline financial tables, split-bleed contrast layouts, and high-density research commentary. Card bans and eyebrow bans apply only to this style.
>
> [Offline HTML deck (Tech Cobalt)](gallery/styles/business/index.html) · [Finance Burgundy](gallery/styles/business/finance.html) · [Consumer Terracotta](gallery/styles/business/consumer.html) · [Style guide](references/styles/business.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/business/slide_1.png"><img src="gallery/styles/business/slide_1.png" alt="Business dark navy cover with vertical KPI strip" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/business/slide_2.png"><img src="gallery/styles/business/slide_2.png" alt="Business KPI strip and financial hairline table" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/business/slide_4.png"><img src="gallery/styles/business/slide_4.png" alt="Business 5-stage Value Chain with L6 Harvey Balls governance milestones" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/business/consumer_matrix.png"><img src="gallery/styles/business/consumer_matrix.png" alt="Business Consumer Terracotta tinted split-bleed regional expansion Matrix" width="100%" /></a></td>
  </tr>
</table>

### 3. Editorial (现代杂志与瑞士网格出版风)
> Unites Swiss asymmetric grid discipline with *Monocle / Kinfolk* editorial typography: warm-ivory paper, monumental serif display titles with italic emphasis, crisp sans body, 1px hairline dividers, and proof-mark framing.
>
> [Offline HTML deck](gallery/styles/editorial/index.html) · [Style guide](references/styles/editorial.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_1.png"><img src="gallery/styles/editorial/slide_1.png" alt="Editorial deep charcoal monograph cover" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_2.png"><img src="gallery/styles/editorial/slide_2.png" alt="Editorial 60/40 asymmetric narrative with architectural proof frame" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_3.png"><img src="gallery/styles/editorial/slide_3.png" alt="Editorial 4-step architectural craft Staircase diagram" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/editorial/slide_4.png"><img src="gallery/styles/editorial/slide_4.png" alt="Editorial 2018-2026 architectural heritage Timeline with editor note" width="100%" /></a></td>
  </tr>
</table>

### 4. NIO (蔚来工程风)
> Scandinavian minimalism meets automotive HUD precision: crisp glacier-white Mode A engineering pages with NIO cyan, 0-radius geometry, borderless footers, Mode B midnight horizon slides, and Mode A × Mode B split-bleed panels.
>
> [Offline HTML deck (Banyan ADAS)](gallery/styles/nio/index.html) · [Power Swap & VPP](gallery/styles/nio/swap.html) · [Style guide](references/styles/nio.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_1.png"><img src="gallery/styles/nio/slide_1.png" alt="NIO Mode B horizon cover with HUD telemetry" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_2.png"><img src="gallery/styles/nio/slide_2.png" alt="NIO Mode A telemetry strip and gate status table" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_3.png"><img src="gallery/styles/nio/slide_3.png" alt="NIO split-bleed latency waterfall" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/nio/slide_4.png"><img src="gallery/styles/nio/slide_4.png" alt="NIO Mode B horizon transition slide" width="100%" /></a></td>
  </tr>
</table>

### 5. Vals (点阵工程图)
> Serif headlines start at the left margin without a leading icon by default. Optional pixel icons highlight individual details in the halftone diagrams. The six-slide Chinese example redraws figures from [Vals AI’s hand-built language model experiment](https://www.vals.ai/research/hand-built-language-model) as inline SVG.
>
> [Gallery index](gallery/styles/vals/index.html) · [Hand-built language model](gallery/styles/vals/slides.html) · [Style guide](references/styles/vals.md) · Try: “Turn these experiment notes into Chinese slides in the Vals style.”
>
> [Where the city still holds heat after dusk (simulated data)](gallery/styles/vals/urban-heat.html) · [Community rain garden infiltration (simulated data)](gallery/styles/vals/rain-garden.html) · [Page example and chart drawing](references/styles/vals.md#6-标准参考页)

Copy the complete single-page HTML/CSS example from the style guide. Draw line, bar, dumbbell, and heatmap charts as static HTML, CSS, and inline SVG from that guide, then assemble with the shared presentation script. The HTML opens offline and does not need a chart script.

```bash
node scripts/build_presentation.js --in scratch/rain-garden --out scratch/rain-garden.html --title "社区雨水花园渗滤试验"
```

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_1.png"><img src="gallery/styles/vals/slide_1.png" alt="Exploded model diagram" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_2.png"><img src="gallery/styles/vals/slide_2.png" alt="Prediction cost over time" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_3.png"><img src="gallery/styles/vals/slide_3.png" alt="Distribution of nonzero weights" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/vals/slide_4.png"><img src="gallery/styles/vals/slide_4.png" alt="Silent computation tape" width="100%" /></a></td>
  </tr>
</table>

### 6. Sakura Chroma (复古日系目录风)
> 1980s Japanese audio hardware catalog aesthetic: warm cream halftone paper, deep coffee-ink typography, hard-cut 6-color rainbow stripe, JIS quality stamp, solid offset shadows, and inverted-ink spec sheets.
>
> [Offline HTML deck](gallery/styles/sakura_chroma/index.html) · [Style guide](references/styles/sakura_chroma.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_1.png"><img src="gallery/styles/sakura_chroma/slide_1.png" alt="Sakura Chroma vintage audio catalog poster cover" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_2.png"><img src="gallery/styles/sakura_chroma/slide_2.png" alt="Sakura Chroma asymmetric catalog grid with analog VU meter" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_3.png"><img src="gallery/styles/sakura_chroma/slide_3.png" alt="Sakura Chroma coffee-ink split-bleed 3-tier acoustic Pyramid" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sakura_chroma/slide_4.png"><img src="gallery/styles/sakura_chroma/slide_4.png" alt="Sakura Chroma vintage service manual spec sheet and curve" width="100%" /></a></td>
  </tr>
</table>

### 7. Sketch (手绘白板与工作坊风)
> Dot-grid notebook canvas with hand-drawn irregular sticky notes, solid offset shadows, washi tape, highlighter accents, and sketchy inline SVG flows and matrices. Ideal for design sprints and creative workshops.
>
> [Offline HTML deck](gallery/styles/sketch/index.html) · [Style guide](references/styles/sketch.md)

<table>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_1.png"><img src="gallery/styles/sketch/slide_1.png" alt="Sketch dot-grid sprint notebook cover" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_2.png"><img src="gallery/styles/sketch/slide_2.png" alt="Sketch sticky-note grid with hand-drawn 4-tier checkout Funnel" width="100%" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_3.png"><img src="gallery/styles/sketch/slide_3.png" alt="Sketch 4-step compact sticky-note process flow" width="100%" /></a></td>
    <td width="50%"><a target="_blank" href="gallery/styles/sketch/slide_4.png"><img src="gallery/styles/sketch/slide_4.png" alt="Sketch 2x2 hand-drawn priority whiteboard matrix" width="100%" /></a></td>
  </tr>
</table>

---

## 🖥️ Interactive WYSIWYG Editor

Slide Creator now comes with a local visual editor that bridges the gap between AI generation and human design preferences.

![Interactive WYSIWYG Editor](gallery/editor_screenshot.png)

### Key Editor Features:
- **Real-time Slide Tweaking**: Click on any element (paragraphs, lists, cards, backgrounds) to adjust typography, margins, colors, alignments, borders, and dimensions in real-time.
- **Direct Content Editing**: Double-click or use the textarea inputs to edit slide text content, and see the layout adapt dynamically.
- **Global & Local Style Control**: Modify local overrides (inline styles), global CSS class overrides, or change global CSS variables (like theme color tokens) instantly.
- **Auto-Sync to Files**: Save changes (via `Ctrl+S` or the Save button) to write the modified HTML and scoped styles directly back to your local files.
- **PDF Export**: Built-in export utilities let you print or export your finished deck directly to a PDF.

### Launching the Editor:
After assembling your slide deck, run the following command in your terminal to start the local editor server:
```bash
node scripts/editor/index.js <path-to-assembled-html-file>
```
The server will automatically open your default browser at `http://localhost:5173`.

---

## 🛠 Out of the Box & Environment Dependencies

- **Node.js**: Node.js (v18+) needs to be installed locally to execute packaging and detection scripts.
- **NPM Modules**: Requires `jsdom`, `css-tree`, and `puppeteer`.

*(This skill has a built-in `package.json`. Every time the AI assistant runs this skill, it will automatically check for and run `npm install` beforehand, so users can get started with almost no blockers.)*

## 🚀 Installation & Usage

If your interactive AI natively supports directive-based installation:

```bash
npx skills add exceedhl/slide-creator-skill
```

### Method 2: Direct Directory Copy (Direct Copy)

If your AI environment does not support instruction loading (such as regular Cursor, Cline, or other tools containing local Agent workflows):
1. Download or Clone this project.
2. Directly copy and move the extracted `slide-creator-skill` folder to the Agent skills directory in your project space (for example, under `.agents/skills/`).
3. The Agent will automatically detect the presence of `SKILL.md` in the context and autonomously load this set of formatting tool capabilities.

### Prompt Trigger Examples

**Scenario 1: Generate a complete set of slides from scratch**
Throw a long article/research at AI, and add the Prompt:
> "Use your local slide-creator-skill to help me organize this 3000-word go-to-market strategy into a 12-page Business Report PPT. Use the Business style template."

The AI follows `SKILL.md`: one self-contained page at a time, then assembly, a visual check, and the local editor.

**Scenario 2: Ask for another pass**
If a page still feels tight after delivery:
> "Check and optimize the slides"

