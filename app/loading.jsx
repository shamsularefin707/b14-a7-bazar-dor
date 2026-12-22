export default function Loading() {
  return (
    <div
      role="status"
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 py-10 animate-pulse"
    >
      <span className="sr-only">দাম লোড হচ্ছে…</span>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-44 card p-6">
          <div className="rounded-lg h-14 w-14 bg-mint" />
          <div className="bg-line h-4 rounded mt-6 w-3/4" />
        </div>
      ))}
    </div>
  );
}
