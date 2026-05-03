import { DashboardData } from "@/lib/types";

type SummaryCardsProps = {
  data: DashboardData;
};

function StatCard({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-card backdrop-blur animate-rise">
      <p className="text-xs uppercase tracking-[0.18em] text-slate/80">{label}</p>
      <p className={`mt-2 text-3xl font-semibold ${tone}`}>{value}</p>
    </div>
  );
}

export function SummaryCards({ data }: SummaryCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatCard label="Total Seats" value={data.total_seats} tone="text-ink" />
      <StatCard label="Won" value={data.won} tone="text-emerald-700" />
      <StatCard label="Leading" value={data.leading} tone="text-accent" />
      <StatCard label="Trailing" value={data.trailing} tone="text-ember" />
    </section>
  );
}
