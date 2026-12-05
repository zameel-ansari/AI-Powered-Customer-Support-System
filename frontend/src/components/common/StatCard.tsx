interface Props {
  label: string;
  value: number | string;
  icon: string;
}

export default function StatCard({ label, value, icon }: Props) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}