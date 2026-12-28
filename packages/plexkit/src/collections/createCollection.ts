import * as v from "valibot";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const createCollectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  title: v.string(),
  /** Which kind of items go in it. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Whether it's a search that's kept up to date. */
  smart: v.exactOptional(v.boolean()),
  /** What to search for. Needed if it's `smart`. See {@link addToCollection}. */
  uri: v.exactOptional(v.string())
});

/**
 * ### [Make a collection](https://developer.plex.tv/pms/#tag/Collections/operation/libraryCollectionPostSlash)
 *
 * **POST** `/library/collections`
 */
export const createCollection: Fetcher<
  typeof createCollectionSchema,
  MetadataItems
> = async ({ sectionId, title, type, smart, uri }, options) =>
  request(
    `server`,
    `/library/collections`,
    { method: `POST`, params: { sectionId, title, type, smart, uri } },
    options
  );
