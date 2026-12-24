# Round 1 Evaluation — Tech/SaaS Baseline (`round1_tech_cloud`)

## 1. Automated QA
- `simple_layout_inspector.js`: 6/6 PASS (0 truncations, 0 overflows, 0 font < 12px).

## 2. Visual & Consulting-Grade Critique
1. **Bottom Vertical Void (Slides 2–5)**: All content slides leave 30–35% empty whitespace at the bottom; Slide 6 uses `space-between` which creates an awkward dead gap in the middle. Lacks a structured **Bottom Synthesis / Takeaway Strip** (So-What conclusion bar) and richer vertical exhibit proportions.
2. **Body Copy Too Small & Pale**: `p, li` at `12.5px` in `--text-light` (`#52637A`) lacks boardroom readability and authority. Primary prose should be `13.5px–14px` in `--text-main`, reserving `--text-light` for subtitles, units, and footnotes.
3. **Georgia Old-Style Numerals in KPIs**: Using `--font-serif` (Georgia) for KPI numbers (`64%`, `42.5 元`, `118%`) produces uneven bouncing baselines (old-style figures), undermining financial precision. KPI metrics and table figures should use `--font-sans` with `font-variant-numeric: tabular-nums`.
4. **Missing Header Structural Anchor**: `.slide-header` floats above the body without a crisp bottom rule separating the Action Title zone from the Exhibit zone.
5. **Layout Monotony (`01`/`02` Repetition)**: Slides 2, 3, 4 all repeat the exact same two-column `01`/`02` layout because `business.md` only provides one reference template and no layout pattern library.
6. **Weak Financial Exhibits & Table Alignment**:
   - Slide 4 rendered a Margin Bridge as a plain table instead of a Waterfall/Bridge SVG chart.
   - Numeric columns in tables are left-aligned instead of right-aligned (`tabular-nums`), and total rows lack subtle tonal separation (`--bg-surface`).
   - Slide 3's bar tracks waste 60%+ width on empty gray bars.
7. **Cover Vertical Balance**: Huge empty gap between subtitle and bottom KPI band; lacks a crisp architectural accent rule and stronger visual cadence.

## 3. Optimization Actions for `business.md` (v1)
- Add **Typography & Hierarchy Table** (explicit roles: Serif for Action Titles & Section Headers; Sans + `tabular-nums` for KPIs, tables, and body copy at `13.5px–14px`).
- Add **Header Anchor & Bottom Takeaway Strip** (`.slide-header` with 1px bottom rule; `.takeaway-bar` flat 0-radius tinted conclusion strip with `border-top: 2px solid var(--primary)`—no `border-left` strip!).
- Add **Neutral Surface Adaptation** for Cool / Mineral / Warm domain palettes.
- Add **Consulting Table Spec** (right-aligned numeric columns `.num-col`, subtle total row `.total-row`, compact unit caption).
- Add **Consulting Exhibit & Chart Guidelines** (SVG Waterfall/Bridge, Clean Horizontal Bar with direct labels, Stacked 100% Bar, Harvey Ball Matrix).
- Add **6-Pattern Consulting Layout Library** to eliminate `01`/`02` repetition.
- Upgrade **Cover Layout Spec** with crisp accent bar, structured vertical rhythm, and metadata footer.
