"use client";

// apps/spares/app/components/product/ProductVariantPicker.tsx

import { useMemo, useState } from "react";
import type { ShopifyProduct } from "@/lib/shopify/types";
import {
  findMatchingVariant,
  hasSelectableOptions,
  splitCompoundValue,
} from "@/lib/shopify/variant-utils";
import { useQuote } from "@/lib/quote/QuoteProvider";

interface Props {
  product: ShopifyProduct;
}

export function ProductVariantPicker({ product }: Props) {
  const { addLine } = useQuote();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const noOptions = !hasSelectableOptions(product);

  const [selected, setSelected] = useState<Record<string, string>>(() => {
    if (noOptions) return {};
    const initial: Record<string, string> = {};
    product.options.forEach((opt) => {
      initial[opt.name] = opt.values[0];
    });
    return initial;
  });

  const [compoundParts, setCompoundParts] = useState<Record<string, string[]>>(
    () => {
      const initial: Record<string, string[]> = {};
      product.options.forEach((opt) => {
        if (opt.values.some((v) => v.includes(" / "))) {
          initial[opt.name] = splitCompoundValue(opt.values[0]);
        }
      });
      return initial;
    }
  );

  const matchedVariant = useMemo(() => {
    // Shopify attaches a default option (e.g. Title: "Default Title") to
    // every variant even on products with no real options — matching
    // against that would always fail since our `selected` state is empty
    // for these. Skip matching entirely and just use the one variant.
    if (noOptions) return product.variants[0];
    return findMatchingVariant(product, selected);
  }, [product, selected, noOptions]);

  function handleSimpleSelect(optionName: string, value: string) {
    setSelected((prev) => ({ ...prev, [optionName]: value }));
    setJustAdded(false);
  }

  function handleCompoundPartSelect(
    optionName: string,
    partIndex: number,
    partValue: string
  ) {
    setCompoundParts((prev) => {
      const parts = [...(prev[optionName] ?? [])];
      parts[partIndex] = partValue;
      const next = { ...prev, [optionName]: parts };
      setSelected((sel) => ({ ...sel, [optionName]: parts.join(" / ") }));
      return next;
    });
    setJustAdded(false);
  }

  function compoundPartOptions(rawValues: string[]): string[][] {
    const split = rawValues.map(splitCompoundValue);
    const partCount = Math.max(...split.map((s) => s.length));
    const parts: string[][] = [];
    for (let i = 0; i < partCount; i++) {
      parts.push(Array.from(new Set(split.map((s) => s[i]).filter(Boolean))));
    }
    return parts;
  }

  function handleAddToQuote() {
    if (!matchedVariant) return;

    addLine({
      productHandle: product.handle,
      productTitle: product.title,
      variantTitle: matchedVariant.title,
      sku: matchedVariant.sku,
      quantity,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="space-y-6">
      {!noOptions &&
        product.options.map((opt) => {
          const isCompound = opt.values.some((v) => v.includes(" / "));

          if (!isCompound) {
            return (
              <div key={opt.name}>
                <label className="mb-2 block text-sm font-medium text-navy">
                  {opt.name}
                </label>
                <div className="flex flex-wrap gap-2">
                  {opt.values.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleSimpleSelect(opt.name, value)}
                      className={`rounded border px-3 py-1.5 text-sm transition ${
                        selected[opt.name] === value
                          ? "border-navy bg-navy text-white"
                          : "border-gray-300 bg-white text-navy hover:border-navy"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            );
          }

          const parts = compoundPartOptions(opt.values);
          return (
            <div key={opt.name} className="space-y-4">
              <span className="block text-sm font-medium text-navy">
                {opt.name}
              </span>
              {parts.map((partValues, i) => (
                <div key={i} className="pl-3">
                  <label className="mb-2 block text-xs uppercase tracking-wide text-gray-500">
                    {i === 0 ? "Material" : "Type"}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {partValues.map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() =>
                          handleCompoundPartSelect(opt.name, i, value)
                        }
                        className={`rounded border px-3 py-1.5 text-sm transition ${
                          compoundParts[opt.name]?.[i] === value
                            ? "border-amber bg-amber text-navy"
                            : "border-gray-300 bg-white text-navy hover:border-amber"
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          );
        })}

      <div>
        <label className="mb-2 block text-sm font-medium text-navy">
          Quantity
        </label>
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="w-24 rounded border border-gray-300 px-3 py-1.5"
        />
      </div>

      {matchedVariant ? (
        <div className="text-sm text-gray-600">
          SKU: <span className="font-mono">{matchedVariant.sku}</span>
        </div>
      ) : (
        <div className="text-sm text-red-600">
          That combination isn&apos;t available — try a different selection.
        </div>
      )}

      <button
        type="button"
        onClick={handleAddToQuote}
        disabled={!matchedVariant}
        className="w-full rounded bg-navy px-6 py-3 font-medium text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {justAdded ? "Added ✓" : "Add to Quote"}
      </button>
    </div>
  );
}