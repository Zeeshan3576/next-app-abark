import Link from "next/link";
import CreateNoteForm from "@/components/notes/create-note-form";
import { requireUser } from "@/lib/auth";

export default async function NewNotePage() {
  await requireUser();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-3xl gap-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-gray-900">Create Note</h1>
          <Link
            href="/notes"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white"
          >
            Back to Notes
          </Link>
        </div>

        <CreateNoteForm />
      </main>
    </div>
  );
}
