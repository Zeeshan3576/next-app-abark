"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  DEFAULT_NOTES_SORT,
  NOTES_SORT_LABELS,
  NOTES_SORT_VALUES,
  type NotesSort,
} from "@/lib/notes-query";

type NotesListControlsProps = {
  initialQuery: string;
  initialSort: NotesSort;
};

export default function NotesListControls({
  initialQuery,
  initialSort,
}: NotesListControlsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<NotesSort>(initialSort);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setSort(initialSort);
  }, [initialSort]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const currentQuery = searchParams.get("q")?.trim() ?? "";

      if (query === currentQuery) {
        return;
      }

      const nextParams = new URLSearchParams(searchParams.toString());

      if (query) {
        nextParams.set("q", query);
      } else {
        nextParams.delete("q");
      }

      nextParams.set("page", "1");
      const nextQueryString = nextParams.toString();

      startTransition(() => {
        router.replace(nextQueryString ? `${pathname}?${nextQueryString}` : pathname);
      });
    }, 350);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [pathname, query, router, searchParams]);

  function handleSortChange(nextSort: NotesSort) {
    setSort(nextSort);

    const nextParams = new URLSearchParams(searchParams.toString());

    if (nextSort === DEFAULT_NOTES_SORT) {
      nextParams.delete("sort");
    } else {
      nextParams.set("sort", nextSort);
    }

    nextParams.set("page", "1");
    const nextQueryString = nextParams.toString();

    startTransition(() => {
      router.replace(nextQueryString ? `${pathname}?${nextQueryString}` : pathname);
    });
  }

  return (
    <div className="grid gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="grid gap-1">
        <label htmlFor="notes-search" className="text-sm font-medium text-gray-700">
          Search
        </label>
        <input
          id="notes-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search title or content"
          className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
        />
      </div>

      <div className="grid gap-1">
        <label htmlFor="notes-sort" className="text-sm font-medium text-gray-700">
          Sort by
        </label>
        <select
          id="notes-sort"
          value={sort}
          onChange={(event) => handleSortChange(event.target.value as NotesSort)}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none ring-blue-500 focus:ring-2"
        >
          {NOTES_SORT_VALUES.map((sortValue) => (
            <option key={sortValue} value={sortValue}>
              {NOTES_SORT_LABELS[sortValue]}
            </option>
          ))}
        </select>
      </div>

      <p className="text-xs text-gray-500">
        {isPending ? "Updating results..." : "Search updates after a short pause."}
      </p>
    </div>
  );
}
