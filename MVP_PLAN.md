# FounderOS MVP Plan (Shopify Ecommerce)

## 0) Scope Correction
This plan intentionally narrows FounderOS to **Shopify ecommerce businesses only** for MVP. All milestones prioritize merchant leverage in:
- abandoned checkout recovery,
- order exception handling,
- inventory risk prevention,
- cash awareness and follow-through.

## 1) Research Summary (Customer Needs)
Top needs to solve first:
1. Revenue leakage from abandoned checkout and weak follow-up discipline.
2. Operational drag from fulfillment exceptions and return/refund handling.
3. Low-stock surprises and late replenishment decisions.
4. Cash uncertainty due to payout timing + expenses.
5. Need for lightweight, trustworthy automations with approvals.

## 2) Milestone 0 (Done): Planning Docs
- Product brief
- Architecture
- Domain model
- UX map
- MVP plan

## 3) Milestone 1 (Next): Shopify Foundation Sprint
### Goal
Stand up the Shopify-aware platform foundation for all later workflows.

### Scope
1. Next.js shell with required nav sections and command bar placeholder
2. Auth + workspace RBAC
3. Shopify OAuth install flow + store connection persistence
4. Webhook ingestion endpoint (signature verification + raw event storage)
5. Core Prisma schema (workspace, store connection, events, tasks, activities, approvals, agent actions)
6. Seed demo store scenario (orders, low-stock, delayed fulfillment, overdue expense)
7. Event/activity timeline rendering on Home

### Exit Criteria
- A workspace can connect one Shopify store in dev mode.
- Incoming test webhooks are processed idempotently and visible in logs.
- Home page renders merchant brief placeholders from normalized event data.

## 4) Milestone 2: Merchant Ops Core
- Abandoned checkout queue + recovery tasks
- Fulfillment issue tracker and resolution tasks
- Low-stock monitor and replenishment tasking
- Basic docs/notes linking to issues and tasks

## 5) Milestone 3: Agentic Core
- Founder daily brief engine
- Sales/Retention, Ops, Finance, Knowledge agents
- Approval inbox and action execution log
- Honest capability labeling (no fake automation claims)

## 6) Milestone 4: Workflow Automation + Insights
- Workflow builder with Shopify trigger templates
- Run history and failure diagnostics
- Insights dashboard (recovery %, exception resolution time, stockout risk, cash pressure)

## 7) Milestone 5: Reliability + Demo Polish
- Error/empty/loading state pass
- Integration tests for webhook → workflow → approval pipeline
- Seeded realistic merchant demo paths
- Ops docs and runbooks

## 8) Dependencies
1. Auth/workspace
2. Shopify connect + webhook ingestion
3. Normalized event/read models
4. Task/activity infrastructure
5. Agents + approvals
6. Automations + insights

## 9) Risks and Mitigations
1. **Webhook complexity/race conditions** → enforce idempotency keys + retries
2. **Scope creep beyond Shopify** → explicit no-multi-channel rule for MVP
3. **Low trust in AI actions** → rationale + approvals + full logs by default
4. **Data quality drift** → raw payload retention + deterministic normalizers

## 10) Immediate Next Step (What I should do now)
Start **Milestone 1: Shopify Foundation Sprint** by implementing:
1. app shell/routes,
2. auth/workspace model,
3. Shopify connection + webhook ingestion,
4. core schema + seed,
5. Home brief placeholder fed by event timeline.
