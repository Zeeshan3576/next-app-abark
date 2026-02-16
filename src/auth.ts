import { randomBytes } from "node:crypto";
import NextAuth from "next-auth";
import { Prisma } from "@/app/generated/prisma/client";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import prisma from "@/lib/prisma";

function getStringCredential(
  value: unknown,
  options?: { trim?: boolean },
): string {
  if (typeof value !== "string") {
    return "";
  }

  return options?.trim === false ? value : value.trim();
}

async function ensureOAuthUser(
  user: {
    name?: string | null;
    email?: string | null;
  },
  providerName: string,
): Promise<boolean> {
  const email = user.email?.trim().toLowerCase();

  if (!email) {
    return false;
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingUser) {
    return true;
  }

  const fallbackName = email.split("@")[0] || `${providerName} User`;
  const name = user.name?.trim() || fallbackName;
  const randomPassword = randomBytes(32).toString("hex");
  const passwordHash = await hashPassword(randomPassword);

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });
  } catch (errorValue) {
    if (
      errorValue instanceof Prisma.PrismaClientKnownRequestError &&
      errorValue.code === "P2002"
    ) {
      return true;
    }

    throw errorValue;
  }

  return true;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Google({
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
    GitHub({
      authorization: {
        params: {
          scope: "read:user user:email",
        },
      },
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = getStringCredential(credentials?.email).toLowerCase();
        const password = getStringCredential(credentials?.password, {
          trim: false,
        });

        if (!email || !password) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: {
            email,
          },
          select: {
            id: true,
            name: true,
            email: true,
            passwordHash: true,
          },
        });

        if (!user) {
          return null;
        }

        const isValidPassword = await verifyPassword(
          password,
          user.passwordHash,
        );

        if (!isValidPassword) {
          return null;
        }

        return {
          id: String(user.id),
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
  callbacks: {
    authorized({ auth }) {
      return !!auth;
    },
    async signIn({ user, account }) {
      if (account?.provider !== "github" && account?.provider !== "google") {
        return true;
      }

      const providerName = account.provider === "google" ? "Google" : "GitHub";
      const hasUser = await ensureOAuthUser(user, providerName);

      if (!hasUser) {
        return `/login?error=${account.provider}_email_required`;
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: {
            email: user.email.toLowerCase(),
          },
          select: {
            id: true,
            name: true,
            email: true,
          },
        });

        if (dbUser) {
          token.id = String(dbUser.id);
          token.name = dbUser.name;
          token.email = dbUser.email;
          return token;
        }
      }

      if (user?.id) {
        token.id = user.id;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id =
          typeof token.id === "string" ? token.id : token.sub ?? "";

        if (typeof token.name === "string") {
          session.user.name = token.name;
        }

        if (typeof token.email === "string") {
          session.user.email = token.email;
        }
      }

      return session;
    },
  },
});
