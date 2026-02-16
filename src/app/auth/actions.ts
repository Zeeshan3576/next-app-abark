"use server";

import { AuthError } from "next-auth";
import { Prisma } from "@/app/generated/prisma/client";
import { signIn, signOut } from "@/auth";
import type {
  AuthFormErrors,
  AuthFormState,
  AuthFormValues,
} from "@/app/auth/form-state";
import { sanitizeNextPath } from "@/lib/auth";
import { hashPassword } from "@/lib/auth/password";
import prisma from "@/lib/prisma";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toAuthErrorMessage(errorValue: unknown): string {
  if (
    errorValue instanceof Prisma.PrismaClientKnownRequestError &&
    (errorValue.code === "P2021" || errorValue.code === "P2022")
  ) {
    return "Database schema is not up to date. Run migrations and try again.";
  }

  if (errorValue instanceof Prisma.PrismaClientInitializationError) {
    return "Could not connect to the database. Check DATABASE_URL and try again.";
  }

  return "Could not complete this request. Please try again.";
}

function authErrorToMessage(errorValue: AuthError): string {
  if (errorValue.type === "CredentialsSignin") {
    return "Invalid email or password.";
  }

  return "Could not complete authentication. Please try again.";
}

function getTrimmedField(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

function getField(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

function validateAuthInput(formData: FormData): {
  values: AuthFormValues;
  errors: AuthFormErrors;
  name?: string;
  email?: string;
  password?: string;
  nextPath: string;
} {
  const values: AuthFormValues = {
    name: getTrimmedField(formData, "name"),
    email: getTrimmedField(formData, "email").toLowerCase(),
    next: sanitizeNextPath(getTrimmedField(formData, "next")),
  };
  const password = getField(formData, "password");
  const errors: AuthFormErrors = {};

  if (values.name && values.name.length > 80) {
    errors.name = "Name must be 80 characters or fewer.";
  }

  if (!values.email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  return {
    values,
    errors,
    name: values.name,
    email: values.email,
    password,
    nextPath: values.next ?? "/notes",
  };
}

export async function registerUser(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { values, errors, name, email, password, nextPath } =
    validateAuthInput(formData);

  if (!name) {
    errors.name = "Name is required.";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (Object.keys(errors).length > 0 || !name || !email || !password) {
    return {
      success: false,
      message: "",
      values,
      errors,
    };
  }

  try {
    const passwordHash = await hashPassword(password);

    await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
      select: {
        id: true,
      },
    });
  } catch (errorValue) {
    if (
      errorValue instanceof Prisma.PrismaClientKnownRequestError &&
      errorValue.code === "P2002"
    ) {
      return {
        success: false,
        message: "",
        values,
        errors: {
          email: "An account with this email already exists.",
        },
      };
    }

    return {
      success: false,
      message: "",
      values,
      errors: {
        form: toAuthErrorMessage(errorValue),
      },
    };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: nextPath,
    });
  } catch (errorValue) {
    if (errorValue instanceof AuthError) {
      return {
        success: false,
        message: "",
        values,
        errors: {
          form: authErrorToMessage(errorValue),
        },
      };
    }

    throw errorValue;
  }

  return {
    success: true,
    message: "",
    values,
    errors: {},
  };
}

export async function loginUser(
  _prevState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const { values, errors, email, password, nextPath } = validateAuthInput(formData);

  if (Object.keys(errors).length > 0 || !email || !password) {
    return {
      success: false,
      message: "",
      values,
      errors,
    };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: nextPath,
    });
  } catch (errorValue) {
    if (errorValue instanceof AuthError) {
      return {
        success: false,
        message: "",
        values,
        errors: {
          form: authErrorToMessage(errorValue),
        },
      };
    }

    throw errorValue;
  }

  return {
    success: true,
    message: "",
    values,
    errors: {},
  };
}

export async function logoutUser(): Promise<void> {
  await signOut({
    redirectTo: "/login",
  });
}
