import { redirect } from "next/navigation";
import GitHubSignInButton from "@/components/auth/github-signin-button";
import GoogleSignInButton from "@/components/auth/google-signin-button";
import RegisterForm from "@/components/auth/register-form";
import { getCurrentUser, sanitizeNextPath } from "@/lib/auth";

function extractPathFromCallbackUrl(callbackUrl: string | undefined): string {
  if (!callbackUrl) {
    return "";
  }

  try {
    if (callbackUrl.startsWith("/")) {
      const relativeUrl = new URL(callbackUrl, "http://localhost");
      return `${relativeUrl.pathname}${relativeUrl.search}`;
    }

    const absoluteUrl = new URL(callbackUrl);
    return `${absoluteUrl.pathname}${absoluteUrl.search}`;
  } catch {
    return callbackUrl;
  }
}

type RegisterPageProps = {
  searchParams: Promise<{
    next?: string;
    callbackUrl?: string;
  }>;
};

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/notes");
  }

  const { next, callbackUrl } = await searchParams;
  const nextPath = sanitizeNextPath(
    next || extractPathFromCallbackUrl(callbackUrl),
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-md gap-6">
        <div className="grid gap-2">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="text-sm text-gray-600">
            Register to create and manage your own notes.
          </p>
        </div>

        <RegisterForm nextPath={nextPath} />
        <div className="grid gap-3">
          <p className="text-center text-xs uppercase tracking-wide text-gray-500">or</p>
          <GoogleSignInButton nextPath={nextPath} />
          <GitHubSignInButton nextPath={nextPath} />
        </div>
      </main>
    </div>
  );
}
