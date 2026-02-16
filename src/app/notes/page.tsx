import Link from "next/link";
import { logoutUser } from "@/app/auth/actions";
import NoteSubmitButton from "@/components/notes/note-submit-button";
import NotesListControls from "@/components/notes/notes-list-controls";
import { requireUser } from "@/lib/auth";
import {
  buildNotesPath,
  DEFAULT_NOTES_SORT,
  NOTES_PAGE_SIZE,
  parseNotesPage,
  parseNotesSort,
  type NotesSort,
} from "@/lib/notes-query";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

type NotesPageProps = {
  searchParams: Promise<{
    q?: string;
    sort?: string;
    page?: string;
  }>;
};

function getNotesOrderBy(sort: NotesSort) {
  switch (sort) {
    case "oldest":
      return {
        createdAt: "asc" as const,
      };
    case "title_asc":
      return [{ title: "asc" as const }, { createdAt: "desc" as const }];
    case "title_desc":
      return [{ title: "desc" as const }, { createdAt: "desc" as const }];
    case "newest":
    default:
      return {
        createdAt: "desc" as const,
      };
  }
}

async function getNotes(options: {
  userId: number;
  query: string;
  sort: NotesSort;
  requestedPage: number;
}) {
  const { userId, query, sort, requestedPage } = options;

  const where = {
    userId,
    ...(query
      ? {
          OR: [
            {
              title: {
                contains: query,
                mode: "insensitive" as const,
              },
            },
            {
              content: {
                contains: query,
                mode: "insensitive" as const,
              },
            },
          ],
        }
      : {}),
  };

  try {
    const totalCount = await prisma.note.count({ where });
    const totalPages = Math.max(1, Math.ceil(totalCount / NOTES_PAGE_SIZE));
    const currentPage = Math.min(requestedPage, totalPages);

    const notes = await prisma.note.findMany({
      where,
      orderBy: getNotesOrderBy(sort),
      skip: (currentPage - 1) * NOTES_PAGE_SIZE,
      take: NOTES_PAGE_SIZE,
    });

    return {
      notes,
      totalCount,
      totalPages,
      currentPage,
      error: "",
    };
  } catch {
    return {
      notes: [],
      totalCount: 0,
      totalPages: 1,
      currentPage: 1,
      error:
        "Could not load notes. Please check your database connection and try again.",
    };
  }
}

function getResultsText(totalCount: number): string {
  if (totalCount === 1) {
    return "1 note";
  }

  return `${totalCount} notes`;
}

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const user = await requireUser();
  const { q, sort, page } = await searchParams;

  const query = (q ?? "").trim();
  const currentSort = parseNotesSort(sort);
  const requestedPage = parseNotesPage(page);

  const { notes, totalCount, totalPages, currentPage, error } = await getNotes({
    userId: user.id,
    query,
    sort: currentSort,
    requestedPage,
  });

  const hasActiveFilters = Boolean(query) || currentSort !== DEFAULT_NOTES_SORT;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <main className="mx-auto grid w-full max-w-3xl gap-6">
        <div className="flex items-center justify-between gap-3">
          <div className="grid gap-1">
            <h1 className="text-3xl font-bold text-gray-900">Notes</h1>
            <p className="text-sm text-gray-600">Welcome, {user.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/notes/new"
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            >
              New Note
            </Link>
            <form action={logoutUser}>
              <NoteSubmitButton
                idleText="Log Out"
                pendingText="Logging Out..."
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
              />
            </form>
          </div>
        </div>

        <NotesListControls initialQuery={query} initialSort={currentSort} />

        {!error ? (
          <p className="text-sm text-gray-600">
            Showing {getResultsText(totalCount)}
            {hasActiveFilters ? " with current filters." : "."}
          </p>
        ) : null}

        {error ? (
          <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        ) : notes.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-600">
            {hasActiveFilters
              ? "No notes match this search and sort combination."
              : "No notes yet. Create your first note."}
          </p>
        ) : (
          <ul className="grid gap-3">
            {notes.map((note) => (
              <li
                key={note.id}
                className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <Link href={`/notes/${note.id}`} className="grid gap-1">
                  <h2 className="text-lg font-semibold text-gray-900">{note.title}</h2>
                  <p className="line-clamp-2 text-sm text-gray-700">{note.content}</p>
                  <p className="text-xs text-gray-500">
                    Created {note.createdAt.toLocaleString()}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {!error && totalPages > 1 ? (
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-700">
            {currentPage > 1 ? (
              <Link
                href={buildNotesPath({
                  query,
                  sort: currentSort,
                  page: currentPage - 1,
                })}
                className="rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-50"
              >
                Previous
              </Link>
            ) : (
              <span className="rounded-md border border-gray-200 px-3 py-1.5 text-gray-400">
                Previous
              </span>
            )}

            <p>
              Page {currentPage} of {totalPages}
            </p>

            {currentPage < totalPages ? (
              <Link
                href={buildNotesPath({
                  query,
                  sort: currentSort,
                  page: currentPage + 1,
                })}
                className="rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-50"
              >
                Next
              </Link>
            ) : (
              <span className="rounded-md border border-gray-200 px-3 py-1.5 text-gray-400">
                Next
              </span>
            )}
          </div>
        ) : null}
      </main>
    </div>
  );
}
