export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-6">
      <div className="h-5 w-24 rounded bg-slate-200" />
      <div className="h-7 w-5/6 rounded bg-slate-200" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-11/12 rounded bg-slate-100" />
        <div className="h-3 w-10/12 rounded bg-slate-100" />
      </div>
      <div className="h-4 w-24 rounded bg-slate-200" />
      <ul className="space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <li key={`comment-skeleton-${index}`} className="border-b pb-3">
            <div className="h-4 w-40 rounded bg-slate-200" />
            <div className="mt-2 h-3 w-32 rounded bg-slate-100" />
            <div className="mt-2 h-3 w-full rounded bg-slate-100" />
          </li>
        ))}
      </ul>
    </main>
  );
}
