# Investment Theory And Trace Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add RIM traceability, AI result-to-trace navigation, and a dynamic first-class investment theory page.

**Architecture:** Reuse the existing mode store and sidebar modes. Add a shared trace model/view that receives structured valuation output, use a compact summary adapter for AI text-derived method prices, and keep theory content as a dedicated interactive React page with CSS-driven motion.

**Tech Stack:** React 19, TypeScript, Zustand, lucide-react, existing CSS tokens, Vitest, FastAPI/Python valuation payloads.

---

### Task 1: Add theory mode and dynamic theory page

**Files:**
- Modify: `frontend/src/stores/modeStore.ts`
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/components/Sidebar/Sidebar.tsx`
- Create: `frontend/src/components/InvestmentTheory/InvestmentTheoryPage.tsx`
- Create: `frontend/src/components/InvestmentTheory/InvestmentTheory.css`

- [ ] Add `'theory'` to the `AnalysisMode` union and render `InvestmentTheoryPage` from `App.tsx`.
- [ ] Add a `BookOpen` sidebar item labelled `投资理论` with description `价值投资原则与模型依据`.
- [ ] Build dynamic page sections: animated principle orbit, four-step methodology rail, model constellation, interactive safety-margin slider/example, and chapter buttons that switch the explanatory panel.
- [ ] State explicitly that the system borrows Graham's margin-of-safety principle but is not the full Graham screening system; show the implemented formula and 30%/10% thresholds.
- [ ] Use reduced-motion media query and token colors; do not add a text-only wall or decorative gradients/orbs.

### Task 2: Add RIM trace panel

**Files:**
- Create: `frontend/src/components/ExpertMode/Lab/RIMTracePanel.tsx`
- Modify: `frontend/src/components/ExpertMode/Lab/RIMTabPanel.tsx`
- Modify: `frontend/src/components/ExpertMode/Lab/ExpertLab.css`

- [ ] Render a collapsible chain: current BPS -> projected EPS/DPS/BPS/ROE -> residual income -> discount -> terminal value -> intrinsic value per share.
- [ ] Read `valuation.calculation_detail`, `parameters`, `inputs`, and `valuation` without recomputing or inventing missing values.
- [ ] Show formula labels and source data labels, including cost of equity, growth, payout ratio, terminal growth, and projection years.
- [ ] Gracefully render `—` when the backend returns incomplete RIM data.

### Task 3: Add shared AI valuation trace view and clickable entry points

**Files:**
- Create: `frontend/src/components/AIMode/ValuationTraceView.tsx`
- Modify: `frontend/src/components/AIMode/AIModeLayout.tsx`
- Modify: `frontend/src/components/AIMode/ValuationMethodPanel.tsx`
- Modify: `frontend/src/components/AIMode/AIMode.css`
- Modify: `frontend/src/stores/modeStore.ts` only if trace state requires a mode-safe route state.

- [ ] Make method rows and the decision footer's detail action open a full-width trace view inside AI mode.
- [ ] Pass structured `methodBreakdown` when available and otherwise render an explicit summary trace with method price, source (`AI 估值分析师输出`), and a link to expert modeling for full detail.
- [ ] Add a method selector for DCF/RIM/相对估值/SOTP and preserve ticker and current analysis state.
- [ ] Add a back-to-analysis action and avoid rendering the old bottom report/trace overlap while the trace view is active.

### Task 4: Tests and verification

**Files:**
- Create or modify: `frontend/src/components/InvestmentTheory/InvestmentTheoryPage.test.tsx`
- Create or modify: `frontend/src/components/ExpertMode/Lab/RIMTracePanel.test.tsx`
- Modify: `frontend/src/components/AIMode/AIModeLayout.test.tsx` if needed.

- [ ] Test theory chapter switching and formula/threshold text.
- [ ] Test RIM trace rendering with a fixture and missing-detail fallback.
- [ ] Test AI method result click invokes trace view and back action restores analysis.
- [ ] Run `npm run build`, `npm test -- --run`, `python -m compileall -q backend`, `python -m unittest tests.test_valuation_v2` and `git diff --check`.
