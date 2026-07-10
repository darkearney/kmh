"use client";

import { useState } from "react";
import { HoneypotField, ConsentCheckbox } from "@/components/forms";

const enquiryTypes = [
  { value: "cement-silo", label: "Cement Silo" },
  { value: "aggregate-silo", label: "Aggregate Silo" },
  { value: "batching-plant", label: "Batching Plant" },
  { value: "silo-protection", label: "Silo Protection / Safety" },
  { value: "spare-parts", label: "Spare Parts" },
  { value: "inspection", label: "Silo Inspection / Audit" },
  { value: "maintenance", label: "Maintenance / Repair" },
  { value: "other", label: "Other / General Enquiry" },
];

export default function ContactForm() {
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
          company: formData.get("company"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          enquiryType: formData.get("enquiryType"),
          message: formData.get("message"),
          type: "contact-page",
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
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
        <svg className="w-10 h-10 text-success mx-auto mb-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-lg font-semibold text-navy">Message Sent</p>
        <p className="mt-2 text-sm text-slate-600">
          {"Thank you for getting in touch. Our team will come back to you within one working day."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <HoneypotField />
      {/* Name and Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-navy mb-1">
            {"Your Name"} <span className="text-error">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-navy mb-1">
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
          />
        </div>
      </div>

      {/* Email and Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-navy mb-1">
            {"Email Address"} <span className="text-error">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-navy mb-1">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150"
          />
        </div>
      </div>

      {/* Enquiry Type */}
      <div>
        <label htmlFor="contact-type" className="block text-sm font-medium text-navy mb-1">
          {"What is this about?"} <span className="text-error">*</span>
        </label>
        <select
          id="contact-type"
          name="enquiryType"
          required
          defaultValue=""
          className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150 bg-white appearance-none cursor-pointer"
        >
          <option value="" disabled>Select an enquiry type</option>
          {enquiryTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-navy mb-1">
          {"Your Message"} <span className="text-error">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your requirements — what you need, site details, capacity, timeline, or anything else that would help us understand your project."
          className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-amber focus:ring-1 focus:ring-amber transition-colors duration-150 resize-none"
        />
      </div>

      {/* Consent */}
      <ConsentCheckbox id="contact-consent" />

      {/* Submit */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto px-8 py-3 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
        <p className="text-xs text-slate-400">
          {"We typically respond within one working day."}
        </p>
      </div>

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">
            {"Something went wrong. Please try again or contact us directly at "}
            <a href="mailto:info@kearneymh.com" className="underline">{"info@kearneymh.com"}</a>
            {" or "}
            <a href="tel:+353469731461" className="underline">{"+353 (46) 973 1461"}</a>.
          </p>
        </div>
      )}
    </form>
  );
}