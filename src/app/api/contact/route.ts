import { NextRequest, NextResponse } from "next/server";

/**
 * Contact / Callback form handler
 *
 * For now, this logs the submission and returns success.
 * Phase 7 (feature/hubspot-integration) will wire this
 * to the HubSpot Forms API.
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, type } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { message: "Name and phone are required" },
        { status: 400 }
      );
    }

    // TODO: Phase 7 — submit to HubSpot Forms API
    // For now, log to console during development
    console.log(`[${type || "contact"}] New submission:`, { name, phone });

    return NextResponse.json({
      success: true,
      message: "Submission received",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}