"use client";

import { useActionState } from "react";
import { updateNote } from "@/app/notes/actions";
import { INITIAL_NOTE_FORM_STATE } from "@/app/notes/note-form-state";
import NoteSubmitButton from "@/components/notes/note-submit-button";

type EditNoteFormProps = {
  id: number;
  title: string;
  content: string;
};

export default function EditNoteForm({
  id,
  title,
  content,
}: EditNoteFormProps) {
  const [state, formAction] = useActionState(updateNote, INITIAL_NOTE_FORM_STATE);
  const safeState = state ?? INITIAL_NOTE_FORM_STATE;
  const appliesToCurrentNote = safeState.values.id === String(id);

  return (
    <form action={formAction} className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <input type="hidden" name="id" value={id} />

      <label className="grid gap-1 text-sm text-gray-700">
        Title
        <input
          name="title"
          type="text"
          defaultValue={appliesToCurrentNote ? safeState.values.title : title}
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {appliesToCurrentNote && safeState.errors.title ? (
        <p className="text-sm text-red-600">{safeState.errors.title}</p>
      ) : null}

      <label className="grid gap-1 text-sm text-gray-700">
        Content
        <textarea
          name="content"
          rows={10}
          defaultValue={appliesToCurrentNote ? safeState.values.content : content}
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {appliesToCurrentNote && safeState.errors.content ? (
        <p className="text-sm text-red-600">{safeState.errors.content}</p>
      ) : null}

      {appliesToCurrentNote && safeState.errors.form ? (
        <p className="text-sm text-red-600">{safeState.errors.form}</p>
      ) : null}
      {appliesToCurrentNote && safeState.message ? (
        <p className="text-sm text-green-700">{safeState.message}</p>
      ) : null}

      <NoteSubmitButton
        idleText="Save Changes"
        pendingText="Saving..."
        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </form>
  );
}
