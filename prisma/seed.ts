import { PrismaClient, MembershipRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "founder@northstarcoffee.co" },
    update: {},
    create: { email: "founder@northstarcoffee.co", name: "Maya Founder" }
  });

  const workspace = await prisma.workspace.create({
    data: { name: "Northstar Coffee" }
  });

  await prisma.teamMembership.create({
    data: {
      userId: user.id,
      workspaceId: workspace.id,
      role: MembershipRole.OWNER
    }
  });

  const store = await prisma.storeConnection.create({
    data: {
      workspaceId: workspace.id,
      shopDomain: "northstar-coffee.myshopify.com",
      accessToken: "demo_access_token",
      scopes: "read_orders,read_customers,read_inventory"
    }
  });

  await prisma.shopifyEvent.createMany({
    data: [
      {
        storeConnectionId: store.id,
        topic: "orders/paid",
        eventId: "evt_order_paid_1001",
        payload: JSON.stringify({ orderId: 1001, totalPrice: 129.0 })
      },
      {
        storeConnectionId: store.id,
        topic: "checkouts/create",
        eventId: "evt_checkout_2001",
        payload: JSON.stringify({ checkoutId: 2001, abandoned: true, subtotalPrice: 89.0 })
      }
    ]
  });

  await prisma.task.createMany({
    data: [
      {
        workspaceId: workspace.id,
        title: "Review high-value abandoned checkout #2001",
        status: "TODO",
        priority: "HIGH"
      },
      {
        workspaceId: workspace.id,
        title: "Reorder Ethiopia Single-Origin (low stock)",
        status: "IN_PROGRESS",
        priority: "HIGH"
      }
    ]
  });

  await prisma.activity.createMany({
    data: [
      {
        workspaceId: workspace.id,
        type: "RISK",
        message: "Low stock risk detected for Ethiopia Single-Origin."
      },
      {
        workspaceId: workspace.id,
        type: "REVENUE",
        message: "1 abandoned checkout over $80 awaiting recovery action."
      }
    ]
  });

  const action = await prisma.agentAction.create({
    data: {
      workspaceId: workspace.id,
      agentType: "SALES_RETENTION",
      actionType: "DRAFT_RECOVERY_MESSAGE",
      rationale: "Checkout #2001 has been idle for 18 hours with high basket value.",
      status: "PENDING_APPROVAL"
    }
  });

  await prisma.approvalRequest.create({
    data: {
      workspaceId: workspace.id,
      agentActionId: action.id,
      requestedBy: user.id,
      status: "PENDING"
    }
  });

  await prisma.eventLog.create({
    data: {
      workspaceId: workspace.id,
      eventType: "SHOPIFY_EVENT_INGESTED",
      actorType: "SYSTEM",
      actorId: store.id,
      subjectType: "ShopifyEvent",
      subjectId: "evt_checkout_2001",
      payload: JSON.stringify({ topic: "checkouts/create" })
    }
  });

  console.log(`Seeded workspace ${workspace.name}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
