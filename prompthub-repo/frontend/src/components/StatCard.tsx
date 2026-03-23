interface Props {
  label: string;
  value: number;
}

export function StatCard({ label, value }: Props) {
  return (
    <div className="card stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
