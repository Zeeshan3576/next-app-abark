import { notFound } from "next/navigation";
import DeleteNoteForm from "@/components/notes/delete-note-form";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

type DeleteNotePageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getNoteForDelete(noteId: number) {
  try {
    const note = await prisma.note.findUnique({
      where: { id: noteId },
      select: {
        id: true,
        title: true,
      },
    });

    return {
      note,
      error: "",
    };
  } catch {
    return {
      note: null,
      error: "Could not load this note for deletion. Please try again.",
    };
  }
}

export default async function DeleteNotePage({ params }: DeleteNotePageProps) {
  const { id } = await params;
  const noteId = Number(id);

  if (!Number.isInteger(noteId) || noteId <= 0) {
    notFound();
  }

  const { note, error } = await getNoteForDelete(noteId);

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
        <h1 className="text-3xl font-bold text-gray-900">Delete Note</h1>
        <p className="text-sm text-gray-700">
          You are about to delete: <span className="font-semibold">{note.title}</span>
        </p>
        <DeleteNoteForm id={note.id} />
      </main>
    </div>
  );
}
