"use client";

import { useActionState } from "react";
import { createNote } from "@/app/notes/actions";
import { INITIAL_NOTE_FORM_STATE } from "@/app/notes/note-form-state";
import NoteSubmitButton from "@/components/notes/note-submit-button";

export default function CreateNoteForm() {
  const [state, formAction] = useActionState(createNote, INITIAL_NOTE_FORM_STATE);
  const safeState = state ?? INITIAL_NOTE_FORM_STATE;

  return (
    <form
      key={safeState.success ? "created" : "idle"}
      action={formAction}
      className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <label className="grid gap-1 text-sm text-gray-700">
        Title
        <input
          name="title"
          type="text"
          placeholder="Note title"
          defaultValue={safeState.values.title}
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {safeState.errors.title ? (
        <p className="text-sm text-red-600">{safeState.errors.title}</p>
      ) : null}

      <label className="grid gap-1 text-sm text-gray-700">
        Content
        <textarea
          name="content"
          rows={8}
          placeholder="Write your note..."
          defaultValue={safeState.values.content}
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {safeState.errors.content ? (
        <p className="text-sm text-red-600">{safeState.errors.content}</p>
      ) : null}

      {safeState.errors.form ? (
        <p className="text-sm text-red-600">{safeState.errors.form}</p>
      ) : null}
      {safeState.message ? (
        <p className="text-sm text-green-700">{safeState.message}</p>
      ) : null}

      <NoteSubmitButton
        idleText="Create Note"
        pendingText="Creating..."
        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </form>
  );
}
