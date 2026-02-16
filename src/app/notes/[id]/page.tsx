import Link from "next/link";
import { notFound } from "next/navigation";
import { logoutUser } from "@/app/auth/actions";
import EditNoteForm from "@/components/notes/edit-note-form";
import NoteSubmitButton from "@/components/notes/note-submit-button";
import { requireUser } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

type NoteDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getNoteById(noteId: number, userId: number) {
  try {
    const note = await prisma.note.findFirst({
      where: {
        id: noteId,
        userId,
      },
    });

    return {
      note,
      error: "",
    };
  } catch {
    return {
      note: null,
      error: "Could not load this note. Please try again.",
    };
  }
}

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
  const user = await requireUser();
  const { id } = await params;
  const noteId = Number(id);

  if (!Number.isInteger(noteId) || noteId <= 0) {
    notFound();
  }

  const { note, error } = await getNoteById(noteId, user.id);

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-10">
        <main className="mx-auto w-full max-w-3xl">
          <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
        </main>
      </div>
    );
  }

  if (!note) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-3xl gap-6">
        <p className="text-sm text-gray-600">Signed in as {user.name}</p>
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-gray-900">Edit Note</h1>
          <div className="flex gap-2">
            <Link
              href="/notes"
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white"
            >
              Back
            </Link>
            <form action={logoutUser}>
              <NoteSubmitButton
                idleText="Log Out"
                pendingText="Logging Out..."
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              />
            </form>
            <Link
              href={`/notes/${note.id}/delete`}
              className="rounded-md border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
            >
              Delete
            </Link>
          </div>
        </div>

        <p className="text-sm text-gray-500">Created {note.createdAt.toLocaleString()}</p>

        <EditNoteForm id={note.id} title={note.title} content={note.content} />
      </main>
    </div>
  );
}
