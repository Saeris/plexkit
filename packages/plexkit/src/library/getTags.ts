import * as v from "valibot";
import type { LibraryTags } from "./types/LibraryTag.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getTagsSchema = v.object({
  /** Which kind of tag, by its `tagType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [List all tags of one kind](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetTags)
 *
 * **GET** `/library/tags`
 */
export const getTags: Fetcher<typeof getTagsSchema, LibraryTags> = async (
  { type },
  options
) => request(`server`, `/library/tags`, { params: { type } }, options);
