"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

import { submitContactMessage } from "@/app/actions";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { initialContactFormState, type ContactFormState } from "@/lib/contact";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <InputGroupButton
      type="submit"
      size="sm"
      variant="default"
      disabled={pending}
    >
      {pending ? "Sending..." : "Send message"}
    </InputGroupButton>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState<ContactFormState, FormData>(
    submitContactMessage,
    initialContactFormState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  const nameError = state.fieldErrors.name?.[0];
  const emailError = state.fieldErrors.email?.[0];
  const messageError = state.fieldErrors.message?.[0];

  return (
    <section className="mx-auto max-w-2xl rounded-xl border bg-card p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Send a message</h2>
      <form ref={formRef} action={formAction} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <InputGroup>
            <InputGroupInput
              id="name"
              name="name"
              type="text"
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? "name-error" : undefined}
              placeholder="Shani atif"
            />
          </InputGroup>
          {nameError ? (
            <p id="name-error" className="text-sm text-destructive">
              {nameError}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <InputGroup>
            <InputGroupInput
              id="email"
              name="email"
              type="email"
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "email-error" : undefined}
              placeholder="example@example.com"
            />
          </InputGroup>
          {emailError ? (
            <p id="email-error" className="text-sm text-destructive">
              {emailError}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium">
            Message
          </label>
          <InputGroup>
            <InputGroupTextarea
              id="message"
              name="message"
              className="min-h-32"
              aria-invalid={Boolean(messageError)}
              aria-describedby={messageError ? "message-error" : undefined}
              placeholder="Tell us how we can help."
            />
            <InputGroupAddon align="block-end" className="justify-end border-t">
              <SubmitButton />
            </InputGroupAddon>
          </InputGroup>
          {messageError ? (
            <p id="message-error" className="text-sm text-destructive">
              {messageError}
            </p>
          ) : null}
        </div>

        {state.message ? (
          <p
            className={`text-sm ${
              state.status === "success" ? "text-green-700" : "text-destructive"
            }`}
          >
            {state.message}
          </p>
        ) : null}
      </form>
    </section>
  );
}
