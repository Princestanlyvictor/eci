import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { fetchResults } from "@/lib/api";

export default async function HomePage() {
  const initialData = await fetchResults();
  return <DashboardClient initialData={initialData} />;
}
