import { API_BASE_URL } from "@/lib/config";
import { ConstituencyData, DashboardData } from "@/lib/types";

export async function fetchResults(): Promise<DashboardData> {
  const response = await fetch(`${API_BASE_URL}/results`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard results");
  }

  return response.json() as Promise<DashboardData>;
}

export async function fetchConstituency(id: string): Promise<ConstituencyData> {
  const response = await fetch(`${API_BASE_URL}/constituency/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch constituency details");
  }

  return response.json() as Promise<ConstituencyData>;
}
