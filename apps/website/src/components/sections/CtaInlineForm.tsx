"use client";

import { useState } from "react";
import { HoneypotField, ConsentCheckbox } from "@/components/forms";

export default function CtaInlineForm() {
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
          email: formData.get("email"),
          message: formData.get("message"),
          type: "homepage-quote",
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
      <div className="text-center py-4">
        <p className="text-lg font-semibold text-amber">Thank you!</p>
        <p className="mt-2 text-sm text-slate-300">
          {"We'll come back to you within one working day."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <HoneypotField />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="cta-name" className="sr-only">Your name</label>
          <input
            id="cta-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
          />
        </div>
        <div>
          <label htmlFor="cta-email" className="sr-only">Email address</label>
          <input
            id="cta-email"
            name="email"
            type="email"
            required
            placeholder="Email address"
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
          />
        </div>
      </div>
      <div>
        <label htmlFor="cta-message" className="sr-only">Brief description of your requirements</label>
        <textarea
          id="cta-message"
          name="message"
          rows={3}
          required
          placeholder="Briefly describe what you need — silo type, capacity, timeline, etc."
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150 resize-none"
        />
      </div>
      <ConsentCheckbox id="cta-consent" variant="dark" />
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto px-8 py-3 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
      >
        {status === "submitting" ? "Sending..." : "Request a Quote"}
      </button>
      {status === "error" && (
        <p className="text-xs text-red-400">
          {"Something went wrong. Please try again or call us on +353 (46) 973 1461."}
        </p>
      )}
    </form>
  );
}