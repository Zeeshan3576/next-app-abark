"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import type {
  NoteFormErrors,
  NoteFormState,
  NoteFormValues,
} from "@/app/notes/note-form-state";

function getField(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

function parseNoteId(formData: FormData): {
  id?: number;
  idValue: string;
  error?: string;
} {
  const idValue = getField(formData, "id");
  const id = Number(idValue);

  if (!idValue) {
    return { idValue, error: "Note id is required." };
  }

  if (!Number.isInteger(id) || id <= 0) {
    return { idValue, error: "Note id must be a positive integer." };
  }

  return { id, idValue };
}

function validateNoteInput(formData: FormData): {
  values: NoteFormValues;
  errors: NoteFormErrors;
  title?: string;
  content?: string;
} {
  const values: NoteFormValues = {
    title: getField(formData, "title"),
    content: getField(formData, "content"),
  };
  const errors: NoteFormErrors = {};

  if (!values.title) {
    errors.title = "Title is required.";
  } else if (values.title.length < 2) {
    errors.title = "Title must be at least 2 characters.";
  } else if (values.title.length > 120) {
    errors.title = "Title must be 120 characters or fewer.";
  }

  if (!values.content) {
    errors.content = "Content is required.";
  } else if (values.content.length > 5000) {
    errors.content = "Content must be 5000 characters or fewer.";
  }

  return {
    values,
    errors,
    title: values.title,
    content: values.content,
  };
}

export async function createNote(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();
  const { values, errors, title, content } = validateNoteInput(formData);

  if (Object.keys(errors).length > 0 || !title || !content) {
    return {
      success: false,
      message: "",
      values,
      errors,
    };
  }

  try {
    await prisma.note.create({
      data: {
        title,
        content,
        userId: user.id,
      },
    });
  } catch {
    return {
      success: false,
      message: "",
      values,
      errors: {
        form: "Could not create note. Please try again.",
      },
    };
  }

  revalidatePath("/notes");

  return {
    success: true,
    message: "Note created.",
    values: {},
    errors: {},
  };
}

export async function updateNote(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();
  const { values, errors, title, content } = validateNoteInput(formData);
  const { id, idValue, error } = parseNoteId(formData);

  const nextValues: NoteFormValues = {
    ...values,
    id: idValue,
  };

  if (error) {
    errors.id = error;
  }

  if (Object.keys(errors).length > 0 || !id || !title || !content) {
    return {
      success: false,
      message: "",
      values: nextValues,
      errors,
    };
  }

  try {
    const result = await prisma.note.updateMany({
      where: {
        id,
        userId: user.id,
      },
      data: {
        title,
        content,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "",
        values: nextValues,
        errors: {
          form: "This note no longer exists.",
        },
      };
    }
  } catch {
    return {
      success: false,
      message: "",
      values: nextValues,
      errors: {
        form: "Could not update note. Please try again.",
      },
    };
  }

  revalidatePath("/notes");
  revalidatePath(`/notes/${id}`);

  return {
    success: true,
    message: "Note updated.",
    values: nextValues,
    errors: {},
  };
}

export async function deleteNote(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  const user = await requireUser();
  const { id, idValue, error } = parseNoteId(formData);

  if (error || !id) {
    return {
      success: false,
      message: "",
      values: {
        id: idValue,
      },
      errors: {
        id: error ?? "Invalid note id.",
      },
    };
  }

  try {
    const result = await prisma.note.deleteMany({
      where: {
        id,
        userId: user.id,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "",
        values: {
          id: idValue,
        },
        errors: {
          form: "This note no longer exists.",
        },
      };
    }
  } catch {
    return {
      success: false,
      message: "",
      values: {
        id: idValue,
      },
      errors: {
        form: "Could not delete note. Please try again.",
      },
    };
  }

  revalidatePath("/notes");
  redirect("/notes");
}
