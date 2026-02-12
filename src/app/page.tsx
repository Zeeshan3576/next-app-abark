import Link from "next/link"

import { ContactForm } from "@/components/contact-form"

export default async function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Contact form</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Submit a message and view persisted records.
          </p>
        </div>

        <Link
          href="/messages"
          className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          View all messages
        </Link>
      </div>

      <ContactForm />
    </main>
  )
}
