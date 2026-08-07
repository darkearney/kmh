// apps/spares/app/components/product/ProductDetail.tsx

import Image from "next/image";
import { ProductVariantPicker } from "./ProductVariantPicker";
import type { ShopifyProduct } from "@/lib/shopify/types";

interface Props {
  product: ShopifyProduct;
}

export function ProductDetail({ product }: Props) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 md:grid-cols-2">
      <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            width={800}
            height={800}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            Photo coming soon
          </div>
        )}
      </div>

      <div>
        <p className="mb-1 text-sm font-medium uppercase tracking-wide text-amber">
          {product.vendor}
        </p>
        <h1 className="mb-4 text-3xl font-semibold text-navy">
          {product.title}
        </h1>

        <div
          className="prose prose-sm mb-8 max-w-none text-gray-700"
          dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
        />

        <ProductVariantPicker product={product} />

        {product.metafields.industry && (
          <p className="mt-8 text-sm text-gray-500">
            Used in: {product.metafields.industry.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}