"use client";

import Link from "next/link";
import { useActionState } from "react";
import { deleteNote } from "@/app/notes/actions";
import { INITIAL_NOTE_FORM_STATE } from "@/app/notes/note-form-state";
import NoteSubmitButton from "@/components/notes/note-submit-button";

type DeleteNoteFormProps = {
  id: number;
};

export default function DeleteNoteForm({ id }: DeleteNoteFormProps) {
  const [state, formAction] = useActionState(deleteNote, INITIAL_NOTE_FORM_STATE);
  const safeState = state ?? INITIAL_NOTE_FORM_STATE;
  const appliesToCurrentNote = safeState.values.id === String(id);

  return (
    <form action={formAction} className="grid gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
      <input type="hidden" name="id" value={id} />

      <p className="text-sm text-red-800">
        This action is permanent. The note will be deleted immediately.
      </p>

      {appliesToCurrentNote && safeState.errors.id ? (
        <p className="text-sm text-red-700">{safeState.errors.id}</p>
      ) : null}
      {appliesToCurrentNote && safeState.errors.form ? (
        <p className="text-sm text-red-700">{safeState.errors.form}</p>
      ) : null}

      <div className="flex gap-2">
        <NoteSubmitButton
          idleText="Delete Note"
          pendingText="Deleting..."
          className="rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <Link
          href={`/notes/${id}`}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
