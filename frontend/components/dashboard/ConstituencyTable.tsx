import Link from "next/link";

import { ConstituencyItem } from "@/lib/types";

type ConstituencyTableProps = {
  rows: ConstituencyItem[];
};

export function ConstituencyTable({ rows }: ConstituencyTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white/85 shadow-card animate-rise">
      <div className="px-4 py-3">
        <h2 className="text-lg font-semibold">Constituencies</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-[#f0ece4] text-left text-xs uppercase tracking-[0.12em] text-slate/80">
            <tr>
              <th className="px-4 py-3">Constituency</th>
              <th className="px-4 py-3">State</th>
              <th className="px-4 py-3">Leading Candidate</th>
              <th className="px-4 py-3">Party</th>
              <th className="px-4 py-3">Votes</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-black/5 hover:bg-[#faf7f1]">
                <td className="px-4 py-3 font-medium">
                  <Link href={`/constituency/${row.id}`} className="underline-offset-4 hover:underline">
                    {row.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{row.state}</td>
                <td className="px-4 py-3">{row.leading_candidate ?? "-"}</td>
                <td className="px-4 py-3">{row.leading_party ?? "-"}</td>
                <td className="px-4 py-3">{row.leading_votes?.toLocaleString("en-IN") ?? "-"}</td>
                <td className="px-4 py-3 capitalize">{row.leading_status ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
