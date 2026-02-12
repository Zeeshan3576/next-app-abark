import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Name must be at least 2 characters." })
    .max(100, { error: "Name must be at most 100 characters." }),
  email: z.preprocess(
    (value) => (typeof value === "string" ? value.trim() : value),
    z
      .email({ error: "Enter a valid email address." })
      .max(254, { error: "Email must be at most 254 characters." }),
  ),
  message: z
    .string()
    .trim()
    .min(5, { error: "Message must be at least 5 characters." })
    .max(1000, { error: "Message must be at most 1000 characters." }),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const storedMessageSchema = contactFormSchema.extend({
  id: z.string(),
  createdAt: z.string(),
});

export type StoredMessage = z.infer<typeof storedMessageSchema>;

export type ContactFormFieldErrors = Partial<
  Record<keyof ContactFormInput, string[] | undefined>
>;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors: ContactFormFieldErrors;
  resetKey: number;
};

export const initialContactFormState: ContactFormState = {
  status: "idle",
  message: null,
  fieldErrors: {},
  resetKey: 0,
};
