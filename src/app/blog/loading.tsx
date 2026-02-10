export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-6">
      <div className="h-6 w-24 rounded bg-slate-200" />
      <ul className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <li key={`skeleton-${index}`} className="border-b pb-3">
            <div className="h-4 w-3/4 rounded bg-slate-200" />
            <div className="mt-2 h-3 w-full rounded bg-slate-100" />
          </li>
        ))}
      </ul>
    </main>
  );
}
