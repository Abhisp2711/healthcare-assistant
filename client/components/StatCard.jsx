export default function StatCard({ icon: Icon, label, value, helper }) {
  return (
    <div className="surface-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted">{label}</p>
        <div className="rounded-2xl bg-accent/10 p-3 text-accent">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-6 text-3xl font-heading">{value}</p>
      <p className="mt-2 text-sm">{helper}</p>
    </div>
  );
}
