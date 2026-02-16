export default function NotesLoading() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-3xl gap-6">
        <div className="flex items-center justify-between gap-3">
          <div className="grid gap-2">
            <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-44 animate-pulse rounded bg-gray-200" />
          </div>
          <div className="h-10 w-24 animate-pulse rounded bg-gray-200" />
        </div>

        <div className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
          <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
          <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
          <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
        </div>

        <ul className="grid gap-3">
          <li className="h-28 animate-pulse rounded-lg border border-gray-200 bg-white" />
          <li className="h-28 animate-pulse rounded-lg border border-gray-200 bg-white" />
          <li className="h-28 animate-pulse rounded-lg border border-gray-200 bg-white" />
        </ul>
      </main>
    </div>
  );
}
