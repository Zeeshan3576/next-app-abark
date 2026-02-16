export const NOTES_SORT_VALUES = [
  "newest",
  "oldest",
  "title_asc",
  "title_desc",
] as const;

export type NotesSort = (typeof NOTES_SORT_VALUES)[number];

export const DEFAULT_NOTES_SORT: NotesSort = "newest";
export const NOTES_PAGE_SIZE = 6;

export const NOTES_SORT_LABELS: Record<NotesSort, string> = {
  newest: "Newest first",
  oldest: "Oldest first",
  title_asc: "Title A to Z",
  title_desc: "Title Z to A",
};

export function parseNotesSort(sortValue: string | undefined): NotesSort {
  if (!sortValue) {
    return DEFAULT_NOTES_SORT;
  }

  return (NOTES_SORT_VALUES as readonly string[]).includes(sortValue)
    ? (sortValue as NotesSort)
    : DEFAULT_NOTES_SORT;
}

export function parseNotesPage(pageValue: string | undefined): number {
  const page = Number(pageValue);

  if (!Number.isInteger(page) || page <= 0) {
    return 1;
  }

  return page;
}

export function buildNotesPath(options: {
  query: string;
  sort: NotesSort;
  page: number;
}): string {
  const params = new URLSearchParams();

  if (options.query) {
    params.set("q", options.query);
  }

  if (options.sort !== DEFAULT_NOTES_SORT) {
    params.set("sort", options.sort);
  }

  if (options.page > 1) {
    params.set("page", String(options.page));
  }

  const queryString = params.toString();
  return queryString ? `/notes?${queryString}` : "/notes";
}
