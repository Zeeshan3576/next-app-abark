"use server"

import { revalidatePath } from "next/cache"

import { addMessage } from "@/lib/messages-store"
import { contactFormSchema, type ContactFormState } from "@/lib/contact"

export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const parsed = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  })

  if (!parsed.success) {
    return {
      status: "error",
      message: "Fix the highlighted fields and submit again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    await addMessage(parsed.data)

    revalidatePath("/")
    revalidatePath("/messages")

    return {
      status: "success",
      message: "Message sent successfully.",
      fieldErrors: {},
    }
  } catch {
    return {
      status: "error",
      message: "Unable to save your message right now. Please try again.",
      fieldErrors: {},
    }
  }
}
