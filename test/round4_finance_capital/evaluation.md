# Round 4 Designer Critique — Finance/Capital (`round4_finance_capital`)

## 1. Automated QA
- `simple_layout_inspector.js`: 6/6 PASS (0 truncations, 0 overflows, 0 font < 12px, 0 whitespace warnings).

## 2. Editorial Visual Wins (v4)
- **Header Accent Micro-Tick (`44px × 2px`)**: Subtle, architectural signature that anchors every slide without visual weight.
- **Line-Weight Discipline (`.exhibit-head.no-rule`)**: Eliminated stacked double black rules above tables on Slides 2 & 6; tables feel printed and composed.
- **Single Focal Point & Vertical Hairline KPIs**: Slides 1 & 2 look calm, institutional, and scannable in under 2 seconds.
- **Direct-Labeled Trend Chart (Slide 3)**: 6% burgundy spread wash + direct right-side labels + `+340 bps` bracket achieves publication-grade clarity without a legend box.
- **Muted Slate Negative Bars (`#64748B`) on Slide 4**: Harmonizes effortlessly with Bordeaux `#8C1D2C`, avoiding muddy crimson-on-burgundy clashes.
- **Editorial Takeaway Strip**: Delicate hairlines + vertical pipe separator (`配置建议 | ...`) feels far more poised than a heavy black bar.

## 3. Micro-Imperfections Caught (Refined in v5)
1. **Waterfall Reference Line Proximity (Slide 4)**: The `12.0%` dashed hurdle line passes within 10px of Bar 1's `10.8%` label. Rule: When a reference line sits close to a dark total bar's top, move the reference legend to the `.exhibit-head` right side or render the total value cleanly *inside* the top of the dark bar in white.
2. **Bubble Label Tightness (Slide 5)**: `38 亿 · 12.8%` inside the `r=36` circle touches the circle rim. Rule: In 2×2 bubble matrices, keep inside-bubble text to ≤ 4 short characters (or put all 2-line labels cleanly outside the circle with consistent offset).
3. **Dark Cover Focal Number Color & Line-Break Hygiene (Slide 1)**:
   - Avoid pastel-tinted focal numbers (`#F2A3AD`) on dark covers; keep all cover KPI numerals in crisp pure `#FFFFFF` and highlight the focal KPI via its label (`--accent-light`) or a delicate top accent tick.
   - Avoid splitting 2-character Chinese words (e.g. `回报`) across lines in large `40px` cover headlines (`max-width` or deliberate `<br>`).
