// apps/spares/app/products/[handle]/page.tsx

import { notFound } from "next/navigation";
import { getProductByHandle } from "@/lib/shopify/queries";
import { ProductDetail } from "@/app/components/product/ProductDetail";

interface Props {
  params: Promise<{ handle: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) notFound();

  return <ProductDetail product={product} />;
}