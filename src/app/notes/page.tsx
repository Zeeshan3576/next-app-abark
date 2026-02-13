import Link from "next/link";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getNotes() {
  try {
    const notes = await prisma.note.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return {
      notes,
      error: "",
    };
  } catch {
    return {
      notes: [],
      error:
        "Could not load notes. Please check your database connection and try again.",
    };
  }
}

export default async function NotesPage() {
  const { notes, error } = await getNotes();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-3xl gap-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-gray-900">Notes</h1>
          <Link
            href="/notes/new"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            New Note
          </Link>
        </div>

        {error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        ) : notes.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-600">
            No notes yet. Create your first note.
          </p>
        ) : (
          <ul className="grid gap-3">
            {notes.map((note) => (
              <li
                key={note.id}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <Link href={`/notes/${note.id}`} className="grid gap-1">
                  <h2 className="text-lg font-semibold text-gray-900">{note.title}</h2>
                  <p className="line-clamp-2 text-sm text-gray-700">{note.content}</p>
                  <p className="text-xs text-gray-500">
                    Created {note.createdAt.toLocaleString()}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
