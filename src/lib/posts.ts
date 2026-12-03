import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"post">;

/** Hugo's `paginate: 8`. Changing this changes /page/N/ URLs. */
export const PAGE_SIZE = 8;

const DAY = 86_400_000;

/**
 * Newest day first — Hugo's default ordering — but within a day, oldest first,
 * so a series published in one sitting reads Part 1, 2, 3 down the page.
 *
 * Posts that share a day therefore need a time in their `date`; without one
 * they tie, and the order falls to whatever the content loader returns (Astro
 * 7 changed it). Times are UTC-day bucketed, so keep them on the same UTC date.
 *
 * Drafts are included while developing and dropped from a production build, so
 * a half-written post can be read in place among the others without any risk
 * of it going out.
 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("post");
  const visible = import.meta.env.PROD ? posts.filter((p) => !p.data.draft) : posts;
  return visible.sort((a, b) => {
    const [ta, tb] = [a.data.date.valueOf(), b.data.date.valueOf()];
    const byDay = Math.floor(tb / DAY) - Math.floor(ta / DAY);
    return byDay || ta - tb || a.id.localeCompare(b.id);
  });
}

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

export function pageSlice<T>(items: T[], page: number): T[] {
  return items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
}

/** Page 1 lives at `/`; the rest at `/page/N/`. */
export function pageHref(page: number): string {
  return page <= 1 ? "/" : `/page/${page}/`;
}

/** "in design" — or "for MyDoc" when a client is named. */
export function attribution(data: Post["data"]): string {
  return data.client ? `for ${data.client}` : `in ${data.topic}`;
}
