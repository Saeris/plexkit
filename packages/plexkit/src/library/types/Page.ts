import * as v from "valibot";

/** Which part of a long list to get. A server can have more than a hundred thousand songs, so it's best not to ask for all of them at once. */
export const pageSchema = v.object({
  /** How many to skip. */
  start: v.pipe(v.number(), v.integer(), v.minValue(0)),
  /** How many to get. With `0`, there's only the `totalSize`. */
  size: v.pipe(v.number(), v.integer(), v.minValue(0))
});

export type Page = v.InferOutput<typeof pageSchema>;

/** Plex takes these as headers. It needs both, or it ignores them. */
export const toPageHeaders = (
  page: Page | undefined
): Record<string, string> =>
  page
    ? {
        "X-Plex-Container-Start": String(page.start),
        "X-Plex-Container-Size": String(page.size)
      }
    : {};
