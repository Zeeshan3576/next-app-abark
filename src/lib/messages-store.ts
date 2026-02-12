import { randomUUID } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"

import { z } from "zod"

import {
  contactFormSchema,
  storedMessageSchema,
  type ContactFormInput,
  type StoredMessage,
} from "@/lib/contact"

const messagesFilePath = path.join(process.cwd(), "data", "messages.json")
const storedMessagesSchema = z.array(storedMessageSchema)

async function ensureMessagesFile() {
  await mkdir(path.dirname(messagesFilePath), { recursive: true })

  try {
    await readFile(messagesFilePath, "utf8")
  } catch (error) {
    const nodeError = error as NodeJS.ErrnoException

    if (nodeError.code === "ENOENT") {
      await writeFile(messagesFilePath, "[]\n", "utf8")
      return
    }

    throw error
  }
}

async function readMessagesFromFile(): Promise<StoredMessage[]> {
  await ensureMessagesFile()
  const fileContents = await readFile(messagesFilePath, "utf8")
  const parsedJson: unknown = fileContents.trim().length
    ? JSON.parse(fileContents)
    : []
  const parsedMessages = storedMessagesSchema.parse(parsedJson)

  return parsedMessages
}

export async function getMessages(): Promise<StoredMessage[]> {
  const messages = await readMessagesFromFile()

  return [...messages].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}

export async function addMessage(input: ContactFormInput): Promise<StoredMessage> {
  const validatedInput = contactFormSchema.parse(input)
  const message: StoredMessage = {
    ...validatedInput,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  }
  const existingMessages = await getMessages()

  existingMessages.unshift(message)
  await writeFile(
    messagesFilePath,
    `${JSON.stringify(existingMessages, null, 2)}\n`,
    "utf8",
  )

  return message
}
