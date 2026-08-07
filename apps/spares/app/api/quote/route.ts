// apps/spares/app/api/quote/route.ts
//
// Receives the quote request form submission, formats it for HubSpot's
// Forms API, and calls submitToHubSpot. Server-side honeypot check as a
// second line of defence behind the client-side one in QuoteRequestForm
// (a bot that skips JS entirely and POSTs straight here would bypass the
// client check, not this one).

import { NextRequest, NextResponse } from "next/server";
import { submitToHubSpot } from "@/lib/hubspot";
import type { QuoteLine } from "@/lib/quote/QuoteProvider";

interface QuoteRequestBody {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  county?: string;
  postcode: string;
  country: string;
  notes?: string;
  lines: QuoteLine[];
  pageUri?: string;
  website?: string; // honeypot field, present if a bot filled it
}

function formatLineItems(lines: QuoteLine[]): string {
  return lines
    .map(
      (l) =>
        `${l.quantity}x ${l.productTitle} (${l.variantTitle}) — SKU: ${l.sku}`
    )
    .join("\n");
}

export async function POST(req: NextRequest) {
  let body: QuoteRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // server-side honeypot check — silently succeed without submitting,
  // same principle as the client-side check: don't tell the bot it was caught
  if (body.website) {
    return NextResponse.json({ success: true });
  }

  if (!body.name || !body.email || !body.lines?.length) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const deliveryAddress = [
    body.addressLine1,
    body.addressLine2,
    body.city,
    body.county,
    body.postcode,
    body.country,
  ]
    .filter(Boolean)
    .join(", ");

  const result = await submitToHubSpot({
    type: "quote",
    pageUri: body.pageUri,
    pageName: "KMH Spares — Quote Request",
    fields: [
      { name: "email", value: body.email },
      { name: "firstname", value: body.name },
      { name: "phone", value: body.phone ?? "" },
      { name: "company", value: body.company ?? "" },
      { name: "delivery_address", value: deliveryAddress },
      { name: "quote_line_items", value: formatLineItems(body.lines) },
      { name: "message", value: body.notes ?? "" },
    ],
  });

  if (!result.success) {
    return NextResponse.json(
      { error: result.error ?? "Submission failed" },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}