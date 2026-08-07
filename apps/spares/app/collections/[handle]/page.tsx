// apps/spares/app/collections/[handle]/page.tsx

import { notFound } from "next/navigation";
import { getCollectionByHandle } from "@/lib/shopify/queries";
import { CollectionGrid } from "@/app/components/sections/CollectionGrid";

interface Props {
  params: Promise<{ handle: string }>;
}

export default async function CollectionPage({ params }: Props) {
  const { handle } = await params;
  const collection = await getCollectionByHandle(handle);

  if (!collection) notFound();

  return <CollectionGrid collection={collection} />;
}