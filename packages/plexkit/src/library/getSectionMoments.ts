import * as v from "valibot";
import type { Artworks } from "./types/Artwork.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionMomentsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List the moments in a library of photos](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetMoment)
 *
 * **GET** `/library/sections/{sectionId}/moment`
 */
export const getSectionMoments: Fetcher<
  typeof getSectionMomentsSchema,
  Artworks
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/moment`,
    undefined,
    options
  );
