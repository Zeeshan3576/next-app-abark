export type NoteFormValues = {
  id?: string;
  title?: string;
  content?: string;
};

export type NoteFormErrors = {
  id?: string;
  title?: string;
  content?: string;
  form?: string;
};

export type NoteFormState = {
  success: boolean;
  message: string;
  values: NoteFormValues;
  errors: NoteFormErrors;
};

export const INITIAL_NOTE_FORM_STATE: NoteFormState = {
  success: false,
  message: "",
  values: {},
  errors: {},
};
