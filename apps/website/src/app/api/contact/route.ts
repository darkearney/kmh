import { NextRequest, NextResponse } from "next/server";
import { submitToHubSpot } from "@kmh/lib/hubspot";

/**
 * Unified contact form handler
 *
 * All forms include a honeypot field ("website"). If it has a value,
 * the submission is silently discarded (bots fill hidden fields,
 * humans don't see them).
 *
 * Valid submissions are forwarded to HubSpot via the Forms API.
 */

interface ContactSubmission {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  message?: string;
  type: string;
  website?: string; // honeypot
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactSubmission = await request.json();
    const { type } = body;

    // Honeypot check — if the hidden "website" field has a value, it's a bot
    if (body.website) {
      // Return success so bots think it worked, but do nothing
      return NextResponse.json({
        success: true,
        message: "Submission received",
      });
    }

    // Validate based on submission type
    switch (type) {
      case "contact-page":
        if (!body.name || !body.email || !body.enquiryType || !body.message) {
          return NextResponse.json(
            { message: "Name, email, enquiry type, and message are required" },
            { status: 400 }
          );
        }
        break;

      case "callback":
        if (!body.name || !body.phone) {
          return NextResponse.json(
            { message: "Name and phone are required" },
            { status: 400 }
          );
        }
        break;

      case "homepage-quote":
        if (!body.name || !body.email || !body.message) {
          return NextResponse.json(
            { message: "Name, email, and message are required" },
            { status: 400 }
          );
        }
        break;

      case "resource-signup":
        if (!body.email) {
          return NextResponse.json(
            { message: "Email is required" },
            { status: 400 }
          );
        }
        break;

      default:
        if (!body.name && !body.email && !body.phone) {
          return NextResponse.json(
            { message: "At least one contact method is required" },
            { status: 400 }
          );
        }
    }

    // Build HubSpot field map based on submission type
    const hubspotFields = [
      { name: "firstname", value: body.name || "" },
      { name: "email", value: body.email || "" },
      { name: "phone", value: body.phone || "" },
      { name: "company", value: body.company || "" },
      { name: "message", value: body.message || "" },
    ];

    if (body.enquiryType) {
      hubspotFields.push({
        name: "enquiry_type",
        value: body.enquiryType,
      });
    }

    // Get page info from referer header
    const referer = request.headers.get("referer") || "";
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

    // Submit to HubSpot
    const hubspotResult = await submitToHubSpot({
      type,
      fields: hubspotFields,
      pageUri: referer,
      pageName: `KMH Website — ${type}`,
      ipAddress: ip,
    });

    if (!hubspotResult.success) {
      console.error("[Contact] HubSpot submission failed:", hubspotResult.error);
      // Still log locally as fallback
      console.log(`[${type}] Fallback local log:`, body);
    }

    // Always log locally as backup
    console.log(`[${type}] Submission:`, {
      name: body.name,
      email: body.email,
      phone: body.phone,
      company: body.company,
      enquiryType: body.enquiryType,
      type,
      hubspot: hubspotResult.success ? "sent" : "failed",
    });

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