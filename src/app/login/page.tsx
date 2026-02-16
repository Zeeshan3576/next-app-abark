import { redirect } from "next/navigation";
import GitHubSignInButton from "@/components/auth/github-signin-button";
import GoogleSignInButton from "@/components/auth/google-signin-button";
import LoginForm from "@/components/auth/login-form";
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

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
    callbackUrl?: string;
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const user = await getCurrentUser();

  if (user) {
    redirect("/notes");
  }

  const { next, callbackUrl, error } = await searchParams;
  const nextPath = sanitizeNextPath(next || extractPathFromCallbackUrl(callbackUrl));
  const oauthError =
    error === "github_email_required"
      ? "GitHub account email is required to continue."
      : error === "google_email_required"
        ? "Google account email is required to continue."
      : "";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-md gap-6">
        <div className="grid gap-2">
          <h1 className="text-3xl font-bold text-gray-900">Log In</h1>
          <p className="text-sm text-gray-600">Access your personal notes workspace.</p>
        </div>

        {oauthError ? (
          <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {oauthError}
          </p>
        ) : null}

        <LoginForm nextPath={nextPath} />
        <div className="grid gap-3">
          <p className="text-center text-xs uppercase tracking-wide text-gray-500">or</p>
          <GoogleSignInButton nextPath={nextPath} />
          <GitHubSignInButton nextPath={nextPath} />
        </div>
      </main>
    </div>
  );
}
