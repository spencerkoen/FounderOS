# FounderOS Application Architecture (Shopify-Only MVP)

## 1) System Overview
FounderOS should be a modular monolith optimized for Shopify event-driven operations:
- Next.js app (UI + APIs)
- Postgres + Prisma
- background worker/queue for webhooks and automations
- AI agent runtime with approval controls

## 2) Stack
- **Frontend:** Next.js, TypeScript, Tailwind, shadcn/ui
- **Backend:** Next.js route handlers + server actions + domain services
- **Data:** Postgres + Prisma
- **Auth:** Clerk (recommended for fast SaaS workspace setup)
- **Storage:** S3-compatible object storage for documents/transcripts
- **Queue:** BullMQ + Redis (or managed equivalent)
- **AI:** model gateway + tool-calling executor + retrieval layer

## 3) Shopify-Centric Service Boundaries
- **Identity/Workspace Service**
- **Shopify Integration Service**
  - OAuth install flow
  - Webhook ingestion and verification
  - Rate-limit-safe Admin API client
- **Commerce Ops Service**
  - Orders, fulfillments, exceptions, returns/refunds tracking
- **Customer Revenue Service**
  - Customers, segments, repeat purchase prompts, recovery tasks
- **Inventory Service**
  - Variant inventory states, low-stock thresholds, replenishment tasks
- **Finance Watch Service**
  - Shopify payouts (where available), invoices/expenses, cash-risk signals
- **Knowledge Service**
  - Notes/docs/meeting summaries + linked records
- **Workflow Service**
  - Trigger-condition-action automations
- **Agent Runtime Service**
  - Founder/Sales-Retention/Ops/Finance/Knowledge agents
- **Approval Service**
  - review and execution governance
- **Event & Activity Service**
  - immutable event log and human-readable timeline

## 4) Event-Driven Data Flow
1. Shopify emits webhook (`orders/create`, `orders/paid`, `checkouts/create`, fulfillment/refund events).
2. Ingestion service verifies signature, stores normalized event, writes `EventLog`.
3. Domain updaters mutate read models (orders, customers, inventory risk, cash watch).
4. Workflow engine evaluates triggers and creates `WorkflowRun` / `AgentAction`.
5. Approval policy decides auto-execute vs queue for review.
6. All outcomes appear in Activity + Agent execution log.

## 5) Agent Orchestration
### Roles
- **Founder Agent:** daily brief and cross-domain prioritization
- **Sales/Retention Agent:** abandoned checkout and repeat-purchase actions
- **Ops Agent:** fulfillment exceptions, SLA tasks, stockout prevention
- **Finance Agent:** payout timing, receivable/expense risk, reminder drafts
- **Knowledge Agent:** meeting/notes extraction and SOP maintenance

### Runtime Components
- Context assembler (Shopify + internal records + recent events + docs)
- Policy engine (Tier 1/2/3 autonomy)
- Typed tool executor (create task, draft message, update status)
- Execution recorder (`AgentAction`, `ApprovalRequest`, `EventLog`)

## 6) Approval and Risk Model
### Tier 1 (Recommend)
- Priorities, risk flags, suggested plays

### Tier 2 (Draft + approval)
- Draft customer/vendor communications
- Draft policy-sensitive updates

### Tier 3 (Auto low-risk)
- Internal task creation
- Linking records
- Status updates and reminders

### Always Require Approval
- Sending external financial/legal commitments
- Destructive data actions
- Payment/account setting changes

## 7) Data Contracts and Normalization
- Preserve raw webhook payloads for traceability
- Maintain normalized read models for UI and agents
- Use idempotency keys for webhook processing
- Workspace + store-level tenancy on all rows

## 8) Security and Reliability
- Signed webhook verification
- Retryable async jobs with dead-letter queue
- Strict RBAC for approval permissions
- Immutable event log for critical actions
- PII-minimizing prompt strategy for AI calls

## 9) Recommended Repo Shape
```
/src
  /app
  /components
  /modules
    /identity
    /shopify
    /commerce-ops
    /customer-revenue
    /inventory
    /finance-watch
    /knowledge
    /agents
    /workflows
    /approvals
    /events
  /lib
    /db
    /auth
    /queue
    /ai
    /shopify-client
  /server/use-cases
```

## 10) Why This Architecture
- Keeps scope tight to Shopify merchant leverage
- Enables fast shipping via modular monolith
- Builds trustworthy automation through approvals and audit trails
- Leaves clean extension points for additional channels in future phases
