# Shopify Customer Needs Research Notes (for FounderOS Scope Tightening)

## Objective
Identify high-leverage operational problems for solo/small Shopify merchants and map them to MVP features.

## Sources Reviewed
1. Shopify Help Center — Recovering abandoned checkouts  
   https://help.shopify.com/en/manual/orders/abandoned-checkouts
2. Shopify Flow action reference — Get abandoned checkout data  
   https://help.shopify.com/en/manual/shopify-flow/reference/actions/get-abandoned-checkout-data
3. Shopify Help Center — Understanding order statuses  
   https://help.shopify.com/en/manual/fulfillment/managing-orders/order-status
4. Shopify Help Center — Setting up order fulfillment  
   https://help.shopify.com/en/manual/fulfillment/setup/fulfillment-options/setting-up-fulfillment
5. Shopify Help Center — Low stock (Stocky/POS context, plus Flow/app recommendation)  
   https://help.shopify.com/en/manual/sell-in-person/shopify-pos/inventory-management/stocky/inventory-management/low-stock
6. Shopify Help Center — Payout timing (Shopify Payments)  
   https://help.shopify.com/en/manual/payments/shopify-payments/payouts/payout-periods
7. Shopify Help Center — Scheduling payouts  
   https://help.shopify.com/en/manual/payments/shopify-payments/payouts/schedule-payouts
8. Shopify Help Center — Fraud analysis  
   https://help.shopify.com/en/manual/fulfillment/managing-orders/protecting-orders/fraud-analysis
9. Shopify Flow trigger — Order risk analyzed  
   https://help.shopify.com/en/manual/shopify-flow/reference/triggers/order-risk-analyzed
10. Shopify Changelog — Summer '25 Edition  
    https://changelog.shopify.com/posts/the-summer-25-edition-is-live

## Key Findings and Product Implications

### 1) Abandoned checkout is a direct revenue-recovery lane
- Shopify provides abandoned checkout workflows and metrics; recovery is channel-constrained and operationally sensitive.
- **Implication:** make abandoned checkout recovery a first-class workflow (queue, drafts, outcomes).

### 2) Fulfillment/return states are complex and operationally costly
- Shopify order/fulfillment/return statuses indicate many edge states that require follow-through.
- **Implication:** FounderOS should normalize exception states and auto-generate resolution tasks.

### 3) Inventory risk is workflow-heavy
- Shopify docs point merchants to automation/app-based patterns for low-stock visibility.
- **Implication:** include low-stock risk cards + replenishment task automation early.

### 4) Cash timing uncertainty is real for small merchants
- Shopify payout timing varies by region/risk and can shift with schedule changes or account conditions.
- **Implication:** cash watch should forecast near-term inflows/outflows and flag delay risk.

### 5) Fraud/risk signals are actionable, not just informational
- Shopify fraud analysis and Flow triggers can drive operational decisions.
- **Implication:** include “high-risk order review” automation and approvals in MVP.

## Scope Decision
FounderOS MVP should remain **Shopify-only** and prioritize:
1. Daily merchant brief
2. Abandoned checkout recovery
3. Fulfillment/return exception operations
4. Inventory low-stock prevention
5. Cash watch with payout awareness
6. Approval-based AI actions and full audit trail
