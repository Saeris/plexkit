import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getFirstCharactersSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Which kind of item to go by. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Plex describes it as another type to go by, and as a number. */
  sort: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema)
});

/**
 * ### [List the letters that titles in a library begin with](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetFirstCharaters)
 *
 * **GET** `/library/sections/{sectionId}/firstCharacters`
 *
 * For jumping to a place in a long list.
 */
export const getFirstCharacters: Fetcher<
  typeof getFirstCharactersSchema,
  LibraryDirectories
> = async ({ sectionId, type, sort, filters }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/firstCharacters`,
    { params: { ...filters, type, sort } },
    options
  );
