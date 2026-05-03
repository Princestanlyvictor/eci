import { Candidate } from "@/lib/types";

type CandidateTableProps = {
  candidates: Candidate[];
};

const statusTone: Record<string, string> = {
  won: "bg-emerald-100 text-emerald-800",
  leading: "bg-teal-100 text-teal-800",
  trailing: "bg-amber-100 text-amber-800",
  lost: "bg-rose-100 text-rose-700",
};

export function CandidateTable({ candidates }: CandidateTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white/90 shadow-card">
      <div className="px-4 py-3">
        <h2 className="text-lg font-semibold">Candidates</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-[#f0ece4] text-left text-xs uppercase tracking-[0.12em] text-slate/80">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Party</th>
              <th className="px-4 py-3">Votes</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate._id} className="border-t border-black/5 hover:bg-[#faf7f1]">
                <td className="px-4 py-3 font-medium">{candidate.name}</td>
                <td className="px-4 py-3">{candidate.party}</td>
                <td className="px-4 py-3">{candidate.votes.toLocaleString("en-IN")}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-semibold uppercase ${
                      statusTone[candidate.status] ?? "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {candidate.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
