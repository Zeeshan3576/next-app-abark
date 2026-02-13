"use client";

import { useFormStatus } from "react-dom";

type NoteSubmitButtonProps = {
  idleText: string;
  pendingText: string;
  className?: string;
};

export default function NoteSubmitButton({
  idleText,
  pendingText,
  className,
}: NoteSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={className}
      disabled={pending}
      aria-disabled={pending}
    >
      {pending ? pendingText : idleText}
    </button>
  );
}
