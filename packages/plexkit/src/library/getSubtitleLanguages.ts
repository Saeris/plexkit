import * as v from "valibot";
import type { LibraryDirectories } from "./types/LibraryDirectory.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";

export const getSubtitleLanguagesSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema)
});

/**
 * ### [List the languages of the subtitles in a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionGetSubtitleLanguages)
 *
 * **GET** `/library/sections/{sectionId}/subtitleLanguage`
 *
 * By language and region, so `en` is among `en-US`.
 */
export const getSubtitleLanguages: Fetcher<
  typeof getSubtitleLanguagesSchema,
  LibraryDirectories
> = async ({ sectionId, filters }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/subtitleLanguage`,
    { params: { ...filters } },
    options
  );
