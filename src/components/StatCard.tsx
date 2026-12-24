interface StatCardProps {
  label: string;
  value: number | string;
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-blue-900 bg-slate-950/60 p-4 transition hover:border-red-500/60">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-red-600 to-blue-500 opacity-70" />
      <p className="text-2xl font-bold tabular-nums text-white">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-blue-300/70">{label}</p>
    </div>
  );
}