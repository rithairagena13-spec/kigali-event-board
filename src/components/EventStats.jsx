
export default function EventStats({ totalEvents, availableEvents, savedEvents }) {
  const stats = [
    { label: "Total Events", value: totalEvents },
    { label: "Available Events", value: availableEvents },
    { label: "Saved Events", value: savedEvents },
  ];

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-6 py-8 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl bg-white p-6 shadow-sm"
        >
          <p className="text-sm text-gray-500">{stat.label}</p>
          <strong className="mt-2 block text-3xl text-green-900">
            {stat.value}
          </strong>
        </div>
      ))}
    </section>
  );
}
