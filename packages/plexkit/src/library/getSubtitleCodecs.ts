import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getSubtitleCodecsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema)
});

/**
 * ### [List the subtitle formats in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetSubtitleCodecs)
 *
 * **GET** `/library/sections/{sectionId}/subtitleCodec`
 */
export const getSubtitleCodecs: Fetcher<
  typeof getSubtitleCodecsSchema,
  LibraryDirectories
> = async ({ sectionId, filters }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/subtitleCodec`,
    { params: { ...filters } },
    options
  );
