import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getAudioLayoutsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema)
});

/**
 * ### [List the audio layouts in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetAudioLayouts)
 *
 * **GET** `/library/sections/{sectionId}/audioLayout`
 *
 * Such as stereo, 5.1 or 7.1.
 */
export const getAudioLayouts: Fetcher<
  typeof getAudioLayoutsSchema,
  LibraryDirectories
> = async ({ sectionId, filters }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/audioLayout`,
    { params: { ...filters } },
    options
  );
