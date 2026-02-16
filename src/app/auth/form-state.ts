export type AuthFormValues = {
  name?: string;
  email?: string;
  next?: string;
};

export type AuthFormErrors = {
  name?: string;
  email?: string;
  password?: string;
  form?: string;
};

export type AuthFormState = {
  success: boolean;
  message: string;
  values: AuthFormValues;
  errors: AuthFormErrors;
};

export const INITIAL_AUTH_FORM_STATE: AuthFormState = {
  success: false,
  message: "",
  values: {},
  errors: {},
};
