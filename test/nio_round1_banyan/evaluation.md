# NIO Round 1 Evaluation — Banyan 3.2 ADAS (`nio_round1_banyan`)

## 1. Automated QA
- `simple_layout_inspector.js`: 6/6 PASS (0 truncations, 0 overflows, 0 font < 12px, 0 whitespace warnings).

## 2. Visual Leap vs. Baseline Gallery
- **Authentic NIO Horizon Identity**: Mode B cover & transition slides now feature the luminous cyan gradient horizon rule and subtle `0.14` radial cyan glow instead of flat black boxes or debug `MODE B` labels.
- **Glacier & Cool Aluminum Palette**: Replacing clinical mint `#F0FDFD` with Glacier `#F2F8F9` and Cool Aluminum `#F6F8FA` elevated the entire white-mode material feel.
- **Mode A × Mode B Split-Bleed (Slides 3 & 4)**: Combining pure white engineering exhibits with `#0B0E14` midnight control/verdict panels creates unmistakable high-tech automotive contrast while preserving NIO's borderless footer.
- **Engineering Status Dots**: 7px square status indicators (`pass` cyan / `fail` crimson / `pending` slate) make gate tables scannable in under a second.

## 3. Micro-Polish Refinements for `nio.md` (v2)
1. **Right-Aligned Numeric → Left-Aligned Status Column Gutter**: When `.num-col` is immediately followed by a left-aligned status column (Slide 2 `召回≥98.5%` → `■ 待收口`), add `padding-left: 20px` on the status column (`.status-col`) for crisp separation.
2. **Mode B Atmospheric Horizon Glow Spec**: Codify the restrained top-right radial cyan glow (`opacity ≤ 0.14`) as an optional Mode B cover signature.
3. **Split-Bleed Dark Pane Footer Breathing**: Ensure bottom KPI block inside `.bleed-pane-dark` keeps `margin-bottom: 12px` above the borderless footer.
