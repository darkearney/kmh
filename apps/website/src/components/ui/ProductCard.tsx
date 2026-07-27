"use client";

import type { ShopifyProduct } from "@/lib/shopify";
import { useCart } from "@/components/cart";
import { useState } from "react";

interface ProductCardProps {
  product: ShopifyProduct;
  layout?: "grid" | "featured";
  collectionSlug?: string;
}

export default function ProductCard({
  product,
  layout = "grid",
  collectionSlug,
}: ProductCardProps) {
  const { addToCart, isLoading } = useCart();
  const [adding, setAdding] = useState(false);

  const image = product.images.edges[0]?.node;
  const price = product.priceRange.minVariantPrice;
  const formattedPrice = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: price.currencyCode,
  }).format(parseFloat(price.amount));

  const firstVariant = product.variants.edges[0]?.node;

  async function handleAddToCart() {
    if (!firstVariant || !product.availableForSale) return;
    setAdding(true);
    await addToCart(firstVariant.id);
    setAdding(false);
  }

  if (layout === "featured") {
    return (
      <div className="lg:flex lg:gap-12 mb-12 pb-12 border-b border-slate-200">
        <div className="lg:w-1/2">
          {image ? (
            <img
              src={image.url}
              alt={image.altText || product.title}
              width={image.width}
              height={image.height}
              className="w-full rounded-lg object-cover aspect-[4/3]"
            />
          ) : (
            <div className="bg-slate-100 rounded-lg aspect-[4/3] flex items-center justify-center text-slate-300 text-sm">
              No image available
            </div>
          )}
        </div>
        <div className="mt-6 lg:mt-0 lg:w-1/2">
          {!product.availableForSale && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-error bg-red-50 rounded mb-2">
              Out of Stock
            </span>
          )}
          <h2 className="text-xl font-bold text-navy">{product.title}</h2>
          {product.vendor && (
            <p className="text-xs text-slate-400 mt-1">{product.vendor}</p>
          )}
          <p className="mt-3 text-slate-600 leading-relaxed text-sm">
            {product.description}
          </p>
          <p className="text-2xl font-bold text-navy mt-4">
            {formattedPrice}
            <span className="text-sm font-normal text-slate-400 ml-1">
              excl. VAT
            </span>
          </p>
          {product.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs text-slate-500 bg-slate-100 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <button
            onClick={handleAddToCart}
            disabled={!product.availableForSale || adding || isLoading}
            className="mt-6 inline-flex items-center px-5 py-2.5 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light active:bg-amber-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
          >
            {adding ? "Adding..." : product.availableForSale ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white border border-slate-200 rounded-lg p-5 hover:border-amber/50 hover:shadow-sm transition-all duration-200">
      {image ? (
        <img
          src={image.url}
          alt={image.altText || product.title}
          width={image.width}
          height={image.height}
          className="w-full rounded aspect-square object-contain bg-slate-50 mb-4"
        />
      ) : (
        <div className="bg-slate-100 rounded aspect-square mb-4 flex items-center justify-center text-slate-300 text-xs">
          No image
        </div>
      )}
      <h3 className="text-sm font-semibold text-navy group-hover:text-amber-dark transition-colors">
        {product.title}
      </h3>
      {product.vendor && (
        <p className="text-xs text-slate-400 mt-0.5">{product.vendor}</p>
      )}
      {!product.availableForSale && (
        <p className="text-xs text-error mt-1">Out of stock</p>
      )}
      <p className="text-base font-bold text-navy mt-2">
        {formattedPrice}
        <span className="text-xs font-normal text-slate-400 ml-1">
          excl. VAT
        </span>
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <button
          onClick={handleAddToCart}
          disabled={!product.availableForSale || adding || isLoading}
          className="w-full px-4 py-2 bg-navy text-white text-sm font-medium rounded-lg hover:bg-navy-light active:bg-navy-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
        >
          {adding ? "Adding..." : product.availableForSale ? "Add to Cart" : "Out of Stock"}
        </button>
        {collectionSlug && (
          <a href={"/spares/" + collectionSlug + "/" + product.handle} className="w-full px-4 py-2 text-center text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:border-navy hover:text-navy transition-colors duration-150">
            View Details
          </a>
        )}
      </div>
    </div>
  );
}