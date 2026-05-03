import { notFound } from "next/navigation";

import { ConstituencyClient } from "@/components/constituency/ConstituencyClient";
import { fetchConstituency } from "@/lib/api";

export default async function ConstituencyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const initialData = await fetchConstituency(id);
    return <ConstituencyClient initialData={initialData} constituencyId={id} />;
  } catch {
    notFound();
  }
}
