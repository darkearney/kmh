/**
 * HubSpot Forms API — Server-side submission
 *
 * Submits form data to HubSpot via their Forms API.
 * No client-side HubSpot tracking script needed.
 *
 * Setup required:
 * 1. Create forms in HubSpot (Marketing → Forms) for each submission type
 * 2. Copy the portal ID and form GUIDs into .env.local
 */

const PORTAL_ID = process.env.HUBSPOT_PORTAL_ID || "";

const FORM_GUIDS: Record<string, string | undefined> = {
  "contact-page": process.env.HUBSPOT_FORM_GUID_CONTACT,
  "callback": process.env.HUBSPOT_FORM_GUID_CALLBACK,
  "homepage-quote": process.env.HUBSPOT_FORM_GUID_QUOTE,
  "resource-signup": process.env.HUBSPOT_FORM_GUID_SIGNUP,
};

interface HubSpotField {
  name: string;
  value: string;
}

interface SubmitToHubSpotOptions {
  type: string;
  fields: HubSpotField[];
  pageUri?: string;
  pageName?: string;
  ipAddress?: string;
}

interface HubSpotResult {
  success: boolean;
  error?: string;
}

export async function submitToHubSpot({
  type,
  fields,
  pageUri,
  pageName,
  ipAddress,
}: SubmitToHubSpotOptions): Promise<HubSpotResult> {
  const formGuid = FORM_GUIDS[type];

  if (!PORTAL_ID || !formGuid) {
    // Log but don't fail — allows development without HubSpot credentials
    console.warn(
      `[HubSpot] Missing credentials for type "${type}". ` +
      `PORTAL_ID: ${PORTAL_ID ? "set" : "missing"}, ` +
      `FORM_GUID: ${formGuid ? "set" : "missing"}. ` +
      `Submission logged locally only.`
    );
    return { success: true };
  }

  try {
    const res = await fetch(
      `https://api-eu1.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${formGuid}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: fields.filter((f) => f.value),
          context: {
            ...(pageUri ? { pageUri } : {}),
            ...(pageName ? { pageName } : {}),
            ...(ipAddress ? { ipAddress } : {}),
          },
        }),
      }
    );

    if (!res.ok) {
      const errorBody = await res.text();
      console.error(`[HubSpot] API error ${res.status}:`, errorBody);
      return { success: false, error: `HubSpot API error: ${res.status}` };
    }

    return { success: true };
  } catch (error) {
    console.error("[HubSpot] Submission failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}