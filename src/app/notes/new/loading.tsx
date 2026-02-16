export default function NewNoteLoading() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-3xl gap-6">
        <div className="h-8 w-40 animate-pulse rounded bg-gray-200" />
        <div className="h-72 animate-pulse rounded-lg border border-gray-200 bg-white" />
      </main>
    </div>
  );
}
