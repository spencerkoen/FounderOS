# FounderOS UX Map (Shopify Ecommerce MVP)

## 1) UX Intent
UI should feel like a calm merchant mission-control center:
- highlight what impacts revenue/cash today,
- resolve order/inventory/support exceptions quickly,
- keep agent actions transparent and reversible when possible.

## 2) Top-Level Navigation
1. **Home**
2. **Sales** (retention + recovery)
3. **Projects**
4. **Finance**
5. **Docs**
6. **Agents**
7. **Automations**
8. **Insights**
9. **Settings**

## 3) App Shell
- Left rail: sections + store switcher
- Top bar: command bar, quick add, notification center
- Main canvas: page work surface
- Right panel: details, linked records, activity, AI suggestions

## 4) Major Pages

### Home
- Daily merchant brief (top 3 priorities)
- Revenue at risk cards (abandoned checkouts, at-risk orders)
- Ops watch cards (fulfillment delays, low stock)
- Cash watch cards (expected payouts, upcoming obligations)
- Approval queue preview

### Sales (Retention + Recovery)
- Abandoned checkout queue
- Repeat purchase opportunities
- High-value customer follow-up list
- Drafted retention/recovery actions

### Projects
- Internal initiatives (launches, promos, replenishment projects)
- Milestones, tasks, blockers
- SOP-backed task templates

### Finance
- Payout timeline + cash watch
- Invoices/expenses (for non-Shopify receivables + operating costs)
- Refund impact view
- Overdue obligations and suggested actions

### Docs
- Meeting notes, SOPs, vendor docs, policy docs
- Meeting-to-action extraction panel
- Linked docs by order/project/issue

### Agents
- Founder, Sales/Retention, Ops, Finance, Knowledge agents
- Approval inbox
- Execution log and rationale views

### Automations
- Trigger-condition-action workflows
- Shopify-trigger templates (low stock, delayed fulfillment, abandoned checkout)
- Run history with failure reasons

### Insights
- Conversion recovery trends
- Order exception trends
- Inventory risk trends
- Cash pressure signals

### Settings
- Workspace/team roles
- Approval policies
- Shopify connection and webhook status
- Agent autonomy controls

## 5) Critical Flows

### A) Daily Merchant Brief
1. Founder opens Home.
2. Reviews top priorities from conversion/ops/cash.
3. Executes suggested actions (create task, queue draft, approve action).

### B) Abandoned Checkout Recovery
1. Sales page surfaces aged abandoned checkouts by value.
2. Agent drafts follow-up strategy/message.
3. Founder approves or edits.
4. System logs action and tracks recovery outcomes.

### C) Fulfillment Exception Resolution
1. Webhook/event flags delayed or mismatched fulfillment state.
2. Ops agent creates resolution checklist.
3. Founder/team resolves blockers and optionally sends approved customer updates.

### D) Inventory Risk Prevention
1. Low-stock alert triggers task.
2. Ops agent suggests reorder plan and owner.
3. Completion updates risk state and trend insights.

### E) Notes/Meeting to Action
1. Founder pastes notes or uploads transcript.
2. Knowledge agent extracts decisions and tasks.
3. Founder confirms; tasks and linked records are created.

## 6) Core Components
- MerchantBriefCard
- RevenueRiskCard
- OpsIssueTable
- CashWatchPanel
- ApprovalQueueList
- AgentActionDrawer
- WorkflowBuilder
- ActivityTimeline

## 7) Interaction Principles
- Command bar first for speed
- Side-panel editing to maintain context
- Clear “why this suggestion” explanations
- No hidden autonomous actions; all externally sensitive actions visible in approvals
