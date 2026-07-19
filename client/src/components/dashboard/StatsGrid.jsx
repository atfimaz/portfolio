import Card from "../ui/Card";

const stats = [
  { label: "Total Projects", value: "—" },
  { label: "Total Blogs", value: "—" },
  { label: "Total Skills", value: "—" },
  { label: "Live Projects", value: "—" },
];

/** Unused placeholder; dashboard now builds its own live stats. */
export default function StatsGrid({ items = stats }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((stat) => (
        <Card key={stat.label}>
          <p className="text-sm text-slate-400">{stat.label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
        </Card>
      ))}
    </div>
  );
}
