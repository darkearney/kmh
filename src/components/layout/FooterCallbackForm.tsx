"use client";

import { useState } from "react";
import { HoneypotField, ConsentCheckbox } from "@/components/forms";

export default function FooterCallbackForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          type: "callback",
          website: formData.get("website"),
        }),
      });

      if (!res.ok) throw new Error("Submission failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="text-sm text-green-400">
        <p className="font-medium">Thank you!</p>
        <p className="mt-1 text-slate-400">
          We&apos;ll call you back within one working day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <HoneypotField />
      <div>
        <label htmlFor="footer-name" className="sr-only">
          Your name
        </label>
        <input
          id="footer-name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
        />
      </div>
      <div>
        <label htmlFor="footer-phone" className="sr-only">
          Phone number
        </label>
        <input
          id="footer-phone"
          name="phone"
          type="tel"
          required
          placeholder="Phone number"
          className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
        />
      </div>
      <ConsentCheckbox id="footer-consent" variant="dark" />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full px-4 py-2.5 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
      >
        {status === "submitting" ? "Sending..." : "Request Callback"}
      </button>
      {status === "error" && (
        <p className="text-xs text-red-400">
          Something went wrong. Please try again or call us directly.
        </p>
      )}
    </form>
  );
}