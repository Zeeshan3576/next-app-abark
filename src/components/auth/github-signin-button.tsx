import { signIn } from "@/auth";
import NoteSubmitButton from "@/components/notes/note-submit-button";

type GitHubSignInButtonProps = {
  nextPath: string;
};

export default function GitHubSignInButton({
  nextPath,
}: GitHubSignInButtonProps) {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("github", {
          redirectTo: nextPath,
        });
      }}
    >
      <NoteSubmitButton
        idleText="Continue with GitHub"
        pendingText="Redirecting..."
        className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      />
    </form>
  );
}
