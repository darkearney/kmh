"use client";

import { useState } from "react";
import { HoneypotField, ConsentCheckbox } from "@/components/forms";

export default function SidebarEmailSignup() {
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
          email: formData.get("email"),
          type: "resource-signup",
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
      <div className="bg-amber/5 border border-amber/20 rounded-lg p-5">
        <p className="text-sm font-semibold text-navy">{"You're in!"}</p>
        <p className="mt-1 text-xs text-slate-600">
          {"We'll send you new guides and technical articles as they're published. No spam, just useful content."}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-navy rounded-lg p-5">
      <p className="text-sm font-semibold text-white">
        Get Technical Guides by Email
      </p>
      <p className="mt-1 text-xs text-slate-400">
        New articles on silo maintenance, compliance, and best practice — delivered when published.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 space-y-2">
        <HoneypotField />
        <label htmlFor="sidebar-email" className="sr-only">Email address</label>
        <input
          id="sidebar-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
        />
        <ConsentCheckbox id="sidebar-consent" variant="dark" />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full px-3 py-2 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
        >
          {status === "submitting" ? "Subscribing..." : "Subscribe"}
        </button>
        {status === "error" && (
          <p className="text-xs text-red-400">{"Something went wrong. Please try again."}</p>
        )}
      </form>
    </div>
  );
}