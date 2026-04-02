# FounderOS Domain Model (Shopify Ecommerce MVP)

## 1) Core Entities

### Identity
- **User**
- **Workspace**
- **TeamMembership**

### Shopify Integration
- **StoreConnection**: connected Shopify store metadata + auth scopes
- **ShopifyEvent**: raw webhook payload + processing status

### CRM/Revenue (kept lightweight for ecommerce)
- **Contact**: internal/external contacts (vendors, partners)
- **Company**: vendor/partner organizations
- **Lead**: wholesale/B2B/collab opportunities (optional in ecommerce motion)
- **Deal**: non-storefront revenue opportunities (optional)
- **Proposal**: commercial proposal (optional)
- **Client**: retained for service/wholesale extensions

### Commerce Operations
- **CustomerProfile**: normalized customer record from Shopify customer data
- **OrderRecord**: normalized order snapshot/status
- **FulfillmentIssue**: delayed/blocked fulfillment or delivery exception
- **ReturnCase**: return/refund workflow tracking

### Delivery / Internal Work
- **Project**: internal initiatives (launches, campaigns, replenishment projects)
- **Milestone**
- **Task**

### Finance
- **Invoice**: non-Shopify receivables (B2B/wholesale/advisory)
- **Expense**
- **PayoutSnapshot**: Shopify payouts timeline and expected cash-in

### Knowledge
- **Document**
- **Note**

### Automation / Intelligence
- **Activity**
- **Workflow**
- **WorkflowRun**
- **AgentAction**
- **ApprovalRequest**
- **EventLog**
- **MetricSnapshot**

## 2) Key Relationships
- Workspace 1—N TeamMembership—N User
- Workspace 1—N StoreConnection
- StoreConnection 1—N ShopifyEvent
- StoreConnection 1—N CustomerProfile
- StoreConnection 1—N OrderRecord
- OrderRecord 1—N FulfillmentIssue
- OrderRecord 1—N ReturnCase
- Workspace 1—N Tasks/Projects/Milestones
- Workspace 1—N Expenses/Invoices/PayoutSnapshots
- Document/Note polymorphically link to OrderRecord, ReturnCase, Task, Project, Invoice, etc.
- Workflow 1—N WorkflowRun
- AgentAction 1—0..1 ApprovalRequest
- ApprovalRequest transitions logged in EventLog

## 3) Shopify-Aligned Lifecycle Flows

### A) Checkout Recovery Flow
1. `ShopifyEvent(checkouts/create | abandoned_checkout/update)` ingested
2. Recovery rule checks elapsed time/segment
3. Sales/Retention agent drafts recovery action
4. Approval required only if external comm policy demands it
5. Outcome logged to Activity + MetricSnapshot

### B) Order Exception Flow
1. `orders/paid` creates/updates `OrderRecord`
2. Fulfillment SLA breached or status conflict creates `FulfillmentIssue`
3. Ops agent creates internal tasks and recommended customer update
4. Approval gate for external communication if configured
5. Resolution updates issue state and logs event trail

### C) Inventory Risk Flow
1. Inventory/variant events or periodic sync update stock levels
2. Threshold breach creates risk signal + task
3. Ops agent proposes replenishment checklist
4. Completion updates MetricSnapshot for stockout-risk trend

### D) Cash Watch Flow
1. Payout and expense data update cash projection
2. Finance agent flags near-term shortfall risk
3. Drafts vendor or receivable follow-up actions (approval-gated)
4. Logs actions and resulting balance-risk changes

## 4) Major State Machines
- **FulfillmentIssue:** `OPEN → INVESTIGATING → CUSTOMER_NOTIFIED → RESOLVED | ESCALATED`
- **ReturnCase:** `OPEN → LABEL_SENT → ITEM_RECEIVED → REFUND_ISSUED | CLOSED_NO_REFUND`
- **Task:** `TODO → IN_PROGRESS → BLOCKED | DONE | CANCELLED`
- **WorkflowRun:** `QUEUED → RUNNING → SUCCEEDED | FAILED | CANCELLED`
- **AgentAction:** `PROPOSED → DRAFTED → PENDING_APPROVAL → APPROVED/REJECTED → EXECUTED | ABORTED`
- **ApprovalRequest:** `PENDING → APPROVED | REJECTED | EXPIRED | CANCELLED`

## 5) Schema Conventions
- All tables include `workspaceId`, `createdAt`, `updatedAt`
- Shopify-linked tables include `storeConnectionId`
- Raw webhook payload preserved in `ShopifyEvent`
- Idempotency keys for webhook processors
- Append-only `EventLog` for sensitive actions

## 6) Extensibility
- Keep `Lead/Deal/Proposal/Client` lightweight for optional B2B channel
- Add marketplace connectors later (Amazon, TikTok Shop, etc.) via generic `ExternalChannelConnection`
