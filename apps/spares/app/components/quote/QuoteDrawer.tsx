"use client";

// apps/spares/app/components/quote/QuoteDrawer.tsx
//
// Three-view panel now: list -> form -> success. The "Request Quote"
// button that used to be a TODO now switches to QuoteRequestForm.

import { useState } from "react";
import { useQuote } from "@/lib/quote/QuoteProvider";
import { QuoteRequestForm } from "./QuoteRequestForm";

type View = "list" | "form" | "success";

export function QuoteTriggerButton() {
  const { count } = useQuote();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative rounded p-2 text-navy hover:bg-gray-50"
        aria-label="Open quote list"
      >
        Quote List
        {count > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber text-xs font-semibold text-navy">
            {count}
          </span>
        )}
      </button>

      {open && <QuoteDrawer onClose={() => setOpen(false)} />}
    </>
  );
}

function QuoteDrawer({ onClose }: { onClose: () => void }) {
  const { lines, removeLine, updateQuantity } = useQuote();
  const [view, setView] = useState<View>("list");

  function handleClose() {
    setView("list"); // reset for next time it's opened
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close"
        onClick={handleClose}
        className="absolute inset-0 bg-black/30"
      />

      <div className="relative flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-navy">
            {view === "list" && "Your Quote List"}
            {view === "form" && "Request Quote"}
            {view === "success" && "Request Sent"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="text-gray-400 hover:text-navy"
            aria-label="Close quote list"
          >
            ✕
          </button>
        </div>

        {view === "list" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <p className="py-12 text-center text-sm text-gray-500">
                  No items added yet. Browse products and select &quot;Add to
                  Quote&quot; to build a request.
                </p>
              ) : (
                <ul className="space-y-4">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-start justify-between gap-3 border-b border-gray-100 pb-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-navy">
                          {line.productTitle}
                        </p>
                        <p className="text-xs text-gray-500">
                          {line.variantTitle}
                        </p>
                        <p className="font-mono text-xs text-gray-400">
                          {line.sku}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          value={line.quantity}
                          onChange={(e) =>
                            updateQuantity(line.id, Number(e.target.value))
                          }
                          className="w-14 rounded border border-gray-300 px-2 py-1 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeLine(line.id)}
                          className="text-xs text-gray-400 hover:text-red-600"
                          aria-label={`Remove ${line.productTitle}`}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-gray-200 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setView("form")}
                  className="w-full rounded bg-amber py-3 font-semibold text-navy hover:bg-amber/90"
                >
                  Request Quote ({lines.length}{" "}
                  {lines.length === 1 ? "item" : "items"})
                </button>
              </div>
            )}
          </>
        )}

        {view === "form" && (
          <QuoteRequestForm
            onBack={() => setView("list")}
            onSuccess={() => setView("success")}
          />
        )}

        {view === "success" && (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="mb-2 text-lg font-semibold text-navy">
              Quote request sent
            </p>
            <p className="text-sm text-gray-500">
              We&apos;ll be in touch shortly to confirm pricing and delivery.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 rounded border border-gray-300 px-4 py-2 text-sm text-navy hover:border-navy"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}