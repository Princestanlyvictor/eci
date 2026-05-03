"use client";

import { useEffect, useMemo, useState } from "react";

import { API_BASE_URL, WS_URL } from "@/lib/config";
import { DashboardData } from "@/lib/types";

import { ConstituencyTable } from "./ConstituencyTable";
import { PartyDistributionChart } from "./PartyDistributionChart";
import { SummaryCards } from "./SummaryCards";

type DashboardClientProps = {
  initialData: DashboardData;
};

export function DashboardClient({ initialData }: DashboardClientProps) {
  const [data, setData] = useState<DashboardData>(initialData);
  const [connectionState, setConnectionState] = useState<"connecting" | "live" | "offline">(
    "connecting"
  );

  useEffect(() => {
    let isMounted = true;
    const socket = new WebSocket(WS_URL);

    socket.onopen = () => {
      if (!isMounted) {
        return;
      }
      setConnectionState("live");
    };

    socket.onclose = () => {
      if (!isMounted) {
        return;
      }
      setConnectionState("offline");
    };

    socket.onerror = () => {
      if (!isMounted) {
        return;
      }
      setConnectionState("offline");
    };

    socket.onmessage = async (event) => {
      try {
        const message = JSON.parse(event.data) as {
          type?: string;
          data?: Partial<DashboardData>;
        };

        if (message.type !== "results_update") {
          return;
        }

        // Fetching the full payload keeps chart/table data in sync with summary cards.
        const response = await fetch(`${API_BASE_URL}/results`, { cache: "no-store" });
        if (!response.ok) {
          return;
        }

        const latest = (await response.json()) as DashboardData;
        if (isMounted) {
          setData(latest);
        }
      } catch {
        // Ignore malformed websocket payloads.
      }
    };

    return () => {
      isMounted = false;
      socket.close();
    };
  }, []);

  const formattedTimestamp = useMemo(() => {
    return new Date(data.last_updated).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  }, [data.last_updated]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
      <section className="rounded-3xl border border-black/10 bg-white/75 p-6 shadow-card backdrop-blur">
        <p className="text-xs uppercase tracking-[0.18em] text-slate/80">Live Election Monitor</p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold md:text-4xl">National Dashboard</h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] ${
              connectionState === "live"
                ? "bg-emerald-100 text-emerald-800"
                : connectionState === "connecting"
                ? "bg-amber-100 text-amber-800"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {connectionState}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate/90">Last updated: {formattedTimestamp}</p>
      </section>

      <SummaryCards data={data} />

      <PartyDistributionChart distribution={data.party_distribution} />

      <ConstituencyTable rows={data.constituencies} />
    </main>
  );
}
