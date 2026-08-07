"use client";

// apps/spares/app/components/quote/QuoteRequestForm.tsx
//
// Customer details + delivery address (NOT a shipping calculator — this
// just collects enough for KMH to work out shipping manually and quote
// it in their reply) + the accumulated line items from QuoteProvider,
// submitted to /api/quote.

import { useState } from "react";
import { useQuote } from "@/lib/quote/QuoteProvider";
import HoneypotField from "@/app/components/forms/HoneypotField";
import ConsentCheckbox from "@/app/components/forms/ConsentCheckbox";

interface Props {
  onSuccess: () => void;
  onBack: () => void;
}

const COUNTRIES = ["Ireland", "United Kingdom", "Other"];

export function QuoteRequestForm({ onSuccess, onBack }: Props) {
  const { lines, clear } = useQuote();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);

    // honeypot check — if a bot filled the decoy field, pretend success
    // and submit nothing, rather than telling it what tripped the trap
    if (formData.get("website")) {
      onSuccess();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          company: formData.get("company"),
          addressLine1: formData.get("addressLine1"),
          addressLine2: formData.get("addressLine2"),
          city: formData.get("city"),
          county: formData.get("county"),
          postcode: formData.get("postcode"),
          country: formData.get("country"),
          notes: formData.get("notes"),
          lines,
          pageUri: window.location.href,
        }),
      });

      if (!res.ok) throw new Error("Submission failed");

      clear();
      onSuccess();
    } catch {
      setError(
        "Something went wrong sending your request — please try again, or email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col">
      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-4">
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-navy"
        >
          ← Back to quote list
        </button>

        <div>
          <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-amber-dark">
            Your Details
          </h3>
          <div className="space-y-3">
            <input
              name="name"
              required
              placeholder="Full name"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              name="phone"
              type="tel"
              placeholder="Phone"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              name="company"
              placeholder="Company (optional)"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-amber-dark">
            Delivery Address
          </h3>
          <p className="mb-2 text-xs text-gray-500">
            We calculate shipping manually and confirm the cost in our
            reply — this just tells us where to quote delivery to.
          </p>
          <div className="space-y-3">
            <input
              name="addressLine1"
              required
              placeholder="Address line 1"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />
            <input
              name="addressLine2"
              placeholder="Address line 2 (optional)"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                name="city"
                required
                placeholder="Town / City"
                className="rounded border border-gray-300 px-3 py-2 text-sm"
              />
              <input
                name="county"
                placeholder="County"
                className="rounded border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                name="postcode"
                required
                placeholder="Postcode / Eircode"
                className="rounded border border-gray-300 px-3 py-2 text-sm"
              />
              <select
                name="country"
                required
                defaultValue=""
                className="rounded border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="" disabled>
                  Country
                </option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-amber-dark">
            Additional Notes
          </h3>
          <textarea
            name="notes"
            rows={3}
            placeholder="Project details, timeline, anything else we should know (optional)"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
        </div>

        <HoneypotField />
        <ConsentCheckbox id="quote-consent" />

        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>

      <div className="border-t border-gray-200 px-6 py-4">
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded bg-amber py-3 font-semibold text-navy hover:bg-amber/90 disabled:opacity-50"
        >
          {submitting
            ? "Sending..."
            : `Submit Quote Request (${lines.length} ${
                lines.length === 1 ? "item" : "items"
              })`}
        </button>
      </div>
    </form>
  );
}