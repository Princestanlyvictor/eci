"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { API_BASE_URL, WS_URL } from "@/lib/config";
import { ConstituencyData } from "@/lib/types";

import { CandidateTable } from "./CandidateTable";

type ConstituencyClientProps = {
  initialData: ConstituencyData;
  constituencyId: string;
};

export function ConstituencyClient({ initialData, constituencyId }: ConstituencyClientProps) {
  const [data, setData] = useState<ConstituencyData>(initialData);

  useEffect(() => {
    let isMounted = true;
    const socket = new WebSocket(WS_URL);

    socket.onmessage = async (event) => {
      try {
        const message = JSON.parse(event.data) as { type?: string; constituency_id?: string };
        if (message.type !== "results_update") {
          return;
        }

        if (message.constituency_id && message.constituency_id !== constituencyId) {
          return;
        }

        const response = await fetch(`${API_BASE_URL}/constituency/${constituencyId}`, {
          cache: "no-store",
        });

        if (!response.ok) {
          return;
        }

        const latest = (await response.json()) as ConstituencyData;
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
  }, [constituencyId]);

  const updatedTime = useMemo(() => {
    return new Date(data.constituency.last_updated).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
    });
  }, [data.constituency.last_updated]);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
      <section className="rounded-3xl border border-black/10 bg-white/80 p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate/80">Constituency View</p>
            <h1 className="mt-1 text-3xl font-semibold">{data.constituency.name}</h1>
            <p className="text-sm text-slate/90">{data.constituency.state}</p>
          </div>
          <Link href="/" className="text-sm font-medium text-accent underline-offset-4 hover:underline">
            Back to dashboard
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 text-sm md:grid-cols-2">
          <div className="rounded-xl border border-black/5 bg-[#f7f2e9] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate/80">Total Votes</p>
            <p className="mt-1 text-2xl font-semibold">{data.constituency.total_votes.toLocaleString("en-IN")}</p>
          </div>
          <div className="rounded-xl border border-black/5 bg-[#f7f2e9] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.12em] text-slate/80">Last Updated</p>
            <p className="mt-1 text-base font-medium">{updatedTime}</p>
          </div>
        </div>
      </section>

      <CandidateTable candidates={data.candidates} />
    </main>
  );
}
