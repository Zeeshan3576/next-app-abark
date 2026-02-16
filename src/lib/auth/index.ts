import "server-only";

import { redirect } from "next/navigation";
import { auth } from "@/auth";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
};

export function sanitizeNextPath(nextPath: string | null | undefined): string {
  if (!nextPath || !nextPath.startsWith("/")) {
    return "/notes";
  }

  if (nextPath.startsWith("//")) {
    return "/notes";
  }

  return nextPath;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  const id = Number(session.user.id);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  const name = session.user.name ?? "";
  const email = session.user.email ?? "";

  if (!name || !email) {
    return null;
  }

  return {
    id,
    name,
    email,
  };
}

export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export { hashPassword, verifyPassword } from "@/lib/auth/password";
