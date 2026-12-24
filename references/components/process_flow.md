# PROCESS_FLOW

## 1. 适用场景 / 路由防呆
平级阶段推进、审批流转、因果路线，以及端到端业务主干与价值链（Value Chain）。有真实年份/日期改 TIMELINE；强调能力高度逐级跃升改 STAIRCASE；数量逐级收敛改 FUNNEL；形成闭合正反馈回路改 FLYWHEEL；无序并列用列表，不要硬画箭头。

## 2. 两种视觉变体与混合结构约定
- **变体 A · 节点连线流（Steps + Hairline Arrows）**：适合操作步骤、审批门禁、因果推演或跨角色泳道。步骤横向或纵向排成一行，连线用克制的 SVG 细线箭头（`stroke-width: 1.2–1.5`），阶名和说明用 HTML 并与对应步骤严格对齐。去卡片化风格下避免给每个步骤套封闭圆角灰框，改用**顶帽细线 / 实心序号圆点（`.pin-badge`）**建立节奏，仅将 1 个当前/关键步骤高亮为 `var(--accent)`。泳道只在角色不同且必须同时看见时使用。
- **变体 B · 互锁燕尾链（Interlocking Chevrons / 价值链）**：适合端到端连续主干链路（客户旅程、交付全链路、波特价值链）。所有燕尾箭头块统一放在同一个内联 SVG `viewBox` 中以 `<polygon>` 绘制，相邻块间留 **`4–6px` 纯白缝隙**，仅将 1 个核心瓶颈/利润杠杆环节填为 `var(--accent)` 焦点色（其余用白底 `1.5px` 深墨描边或深墨实底，严禁彩虹分色）；文字用 HTML 叠加在每个燕尾块中段安全区（绝不用 CSS `clip-path` 裁切文字）。当表达**价值链**时，在上方叠一条轻量浅底横向支持活动带（高度明显低于主活动），右端加结果/利润尖角即可。

## 3. 核心失败模式
- 箭头指向和阅读顺序相反，或说明文字掉到步骤下方对不齐。
- 表达端到端价值链/主干链路时把主活动画成普通矩形方格，丢失互锁燕尾箭头（Chevron）的连续推进感。
- 用 CSS `clip-path` 直接裁切带文字的 `div` 导致首尾文字被切掉，或用 SVG `<text>` 写多行说明导致截断。

## 4. 推荐结构

### 4.1 节点连线流
```html
<div class="flow">
  <div class="flow-step is-current"><strong>01 发现</strong><p>一句结论</p></div>
  <svg class="flow-arrow" viewBox="0 0 48 24" stroke="currentColor" stroke-width="1.5" fill="none" aria-hidden="true"><path d="M0 12h36M28 5l10 7-10 7" /></svg>
  <div class="flow-step"><strong>02 验证</strong><p>一句结论</p></div>
</div>
```

### 4.2 互锁燕尾链（含可选价值链支持带与结果尖角）
```html
<div class="chevron-flow">
  <!-- 仅价值链场景需要：顶部轻量横向支持活动带 -->
  <div class="cf-support"><span>支持活动</span><b>研发</b><b>采购</b><b>组织</b><b>数字化</b></div>
  <div class="cf-row" style="position:relative; height:104px;">
    <svg viewBox="0 0 1152 104" width="100%" height="104" preserveAspectRatio="none" aria-hidden="true">
      <polygon points="0,2 184,2 204,52 184,102 0,102" fill="#FFFFFF" stroke="var(--primary)" stroke-width="1.5" />
      <polygon points="194,2 384,2 404,52 384,102 194,102 214,52" fill="#FFFFFF" stroke="var(--primary)" stroke-width="1.5" />
      <polygon points="394,2 584,2 604,52 584,102 394,102 414,52" fill="#FFFFFF" stroke="var(--primary)" stroke-width="1.5" />
      <polygon points="594,2 784,2 804,52 784,102 594,102 614,52" fill="#FFFFFF" stroke="var(--primary)" stroke-width="1.5" />
      <polygon points="794,2 984,2 1004,52 984,102 794,102 814,52" fill="var(--accent)" />
      <!-- 仅价值链/结果汇聚场景需要：右侧结果/利润尖角 -->
      <polygon points="1014,2 1150,52 1014,102 1034,52" fill="var(--primary)" />
    </svg>
    <div class="cf-labels" style="position:absolute; inset:0; display:grid; grid-template-columns:repeat(5, 1fr) 142px; align-items:center;">
      <div style="padding:0 22px 0 16px;"><strong>01 入站</strong></div>
      <!-- 其余环节文字放在燕尾中段安全区，焦点块反白 -->
    </div>
  </div>
</div>
```
