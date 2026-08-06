import crypto from "crypto";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const rawBody = await req.text(); // must read raw text before any JSON parsing
  const hmacHeader = req.headers.get("x-shopify-hmac-sha256");
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;

  if (!secret) {
    console.error("SHOPIFY_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }

  if (!hmacHeader) {
    return NextResponse.json({ error: "Missing signature" }, { status: 401 });
  }

  const digest = crypto
  .createHmac("sha256", secret)
  .update(rawBody, "utf8")
  .digest("base64");

console.log("WEBHOOK_DEBUG", JSON.stringify({
  digest,
  hmacHeader,
  secretLength: secret.length,
  bodyLength: rawBody.length,
}));

const digestBuffer = Buffer.from(digest);
const headerBuffer = Buffer.from(hmacHeader);

const valid =
  digestBuffer.length === headerBuffer.length &&
  crypto.timingSafeEqual(digestBuffer, headerBuffer);

  if (!valid) {
    console.error("Webhook signature verification failed");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const topic = req.headers.get("x-shopify-topic") ?? "";
  const payload = JSON.parse(rawBody);

  console.log("Verified webhook received:", topic, payload.handle ?? payload.id);

  if (topic.startsWith("products/")) {
    revalidateTag(`product-${payload.handle}`, { expire: 0 });
    } else if (topic.startsWith("collections/")) {
    revalidateTag(`collection-${payload.handle}`, { expire: 0 });
    } else if (topic.startsWith("inventory_levels/")) {
    revalidateTag("inventory", { expire: 0 });
    }

  return NextResponse.json({ received: true }, { status: 200 });
}