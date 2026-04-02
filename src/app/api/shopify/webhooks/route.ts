import crypto from "node:crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { logEvent } from "@/modules/events/log-event";

function verifyShopifyWebhook(rawBody: string, signature: string | null): boolean {
  if (!signature) {
    return false;
  }

  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) {
    return false;
  }

  const digest = crypto.createHmac("sha256", secret).update(rawBody, "utf8").digest("base64");
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature));
}

export async function POST(request: Request) {
  const headerStore = await headers();
  const topic = headerStore.get("x-shopify-topic");
  const eventId = headerStore.get("x-shopify-event-id");
  const signature = headerStore.get("x-shopify-hmac-sha256");
  const shopDomain = headerStore.get("x-shopify-shop-domain");

  if (!topic || !eventId || !shopDomain) {
    return NextResponse.json({ error: "Missing required Shopify headers." }, { status: 400 });
  }

  const rawBody = await request.text();
  if (!verifyShopifyWebhook(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  const connection = await db.storeConnection.findUnique({ where: { shopDomain } });
  if (!connection) {
    return NextResponse.json({ error: "Unknown store connection." }, { status: 404 });
  }

  await db.shopifyEvent.upsert({
    where: {
      storeConnectionId_eventId: {
        storeConnectionId: connection.id,
        eventId
      }
    },
    update: {
      topic,
      payload: rawBody,
      processedAt: new Date()
    },
    create: {
      storeConnectionId: connection.id,
      topic,
      eventId,
      payload: rawBody,
      processedAt: new Date()
    }
  });

  await logEvent({
    workspaceId: connection.workspaceId,
    eventType: "SHOPIFY_WEBHOOK_INGESTED",
    actorType: "SYSTEM",
    actorId: connection.id,
    subjectType: "ShopifyEvent",
    subjectId: eventId,
    payload: { topic, shopDomain }
  });

  return NextResponse.json({ ok: true });
}
