"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerUser } from "@/app/auth/actions";
import { INITIAL_AUTH_FORM_STATE } from "@/app/auth/form-state";
import NoteSubmitButton from "@/components/notes/note-submit-button";

type RegisterFormProps = {
  nextPath: string;
};

export default function RegisterForm({ nextPath }: RegisterFormProps) {
  const [state, formAction] = useActionState(registerUser, INITIAL_AUTH_FORM_STATE);
  const safeState = state ?? INITIAL_AUTH_FORM_STATE;
  const loginHref =
    nextPath && nextPath !== "/notes"
      ? `/login?next=${encodeURIComponent(nextPath)}`
      : "/login";

  return (
    <form action={formAction} className="grid gap-3 rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <input type="hidden" name="next" value={nextPath} />

      <label className="grid gap-1 text-sm text-gray-700">
        Name
        <input
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          defaultValue={safeState.values.name}
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {safeState.errors.name ? <p className="text-sm text-red-600">{safeState.errors.name}</p> : null}

      <label className="grid gap-1 text-sm text-gray-700">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          defaultValue={safeState.values.email}
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {safeState.errors.email ? <p className="text-sm text-red-600">{safeState.errors.email}</p> : null}

      <label className="grid gap-1 text-sm text-gray-700">
        Password
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          className="rounded-md border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
        />
      </label>
      {safeState.errors.password ? (
        <p className="text-sm text-red-600">{safeState.errors.password}</p>
      ) : null}

      {safeState.errors.form ? <p className="text-sm text-red-600">{safeState.errors.form}</p> : null}

      <NoteSubmitButton
        idleText="Create Account"
        pendingText="Creating..."
        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
      />

      <p className="text-sm text-gray-600">
        Already have an account?{" "}
        <Link href={loginHref} className="font-medium text-gray-900 underline-offset-2 hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
