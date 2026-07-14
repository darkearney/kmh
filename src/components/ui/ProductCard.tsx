import type { ShopifyProduct } from "@/lib/shopify";

interface ProductCardProps {
  product: ShopifyProduct;
  layout?: "grid" | "featured";
}

export default function ProductCard({
  product,
  layout = "grid",
}: ProductCardProps) {
  const image = product.images.edges[0]?.node;
  const price = product.priceRange.minVariantPrice;
  const formattedPrice = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: price.currencyCode,
  }).format(parseFloat(price.amount));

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
        <a 
            href={`https://kmhspares.com/products/${product.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center px-5 py-2.5 bg-amber text-navy text-sm font-semibold rounded-lg hover:bg-amber-light transition-colors duration-150"
          >
            View on KMH Spares
          </a>
        </div>
      </div>
    );
  }

  return (
    
    <a  href={`https://kmhspares.com/products/${product.handle}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white border border-slate-200 rounded-lg p-5 hover:border-amber/50 hover:shadow-sm transition-all duration-200 block"
    >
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
    </a>
  );
}