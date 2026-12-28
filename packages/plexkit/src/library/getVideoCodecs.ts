import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getVideoCodecsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema)
});

/**
 * ### [List the video codecs in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetVideoCodecs)
 *
 * **GET** `/library/sections/{sectionId}/videoCodec`
 */
export const getVideoCodecs: Fetcher<
  typeof getVideoCodecsSchema,
  LibraryDirectories
> = async ({ sectionId, filters }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/videoCodec`,
    { params: { ...filters } },
    options
  );
