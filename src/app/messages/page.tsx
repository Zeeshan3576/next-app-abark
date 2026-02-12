import Link from "next/link";

import { getMessages } from "@/lib/messages-store";

export default async function MessagesPage() {
  const messages = await getMessages();

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Messages</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            All messages persisted in <code>data/messages.json</code>.
          </p>
        </div>

        <Link
          href="/"
          className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          Back to form
        </Link>
      </div>

      {messages.length > 0 ? (
        <ul className="space-y-4">
          {messages.map((message) => (
            <li
              key={message.id}
              className="rounded-lg border bg-card p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium">{message.name}</p>
                <span className="text-xs text-muted-foreground">
                  {new Date(message.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {message.email}
              </p>
              <p className="mt-3 whitespace-pre-wrap text-sm">
                {message.message}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No messages saved yet.
          </p>
        </div>
      )}
    </main>
  );
}
