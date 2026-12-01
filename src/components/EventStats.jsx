
export default function EventStats({
  totalEvents,
  availableEvents,
  savedEvents,
}) {
  const stats = [
    {
      label: "Total Events",
      value: totalEvents,
      icon: "📅",
    },
    {
      label: "Available Events",
      value: availableEvents,
      icon: "✨",
    },
    {
      label: "Saved Events",
      value: savedEvents,
      icon: "🔖",
    },
  ];

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-6 py-10 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              {stat.label}
            </p>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl">
              {stat.icon}
            </span>
          </div>

          <strong className="text-4xl font-bold tracking-tight text-slate-900">
            {stat.value}
          </strong>
        </div>
      ))}
    </section>
  );
}
