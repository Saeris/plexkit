import * as v from "valibot";
import type { Artworks } from "./types/Artwork.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionArtworksSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List the backgrounds in a library](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetArts)
 *
 * **GET** `/library/sections/{sectionId}/arts`
 */
export const getSectionArtworks: Fetcher<
  typeof getSectionArtworksSchema,
  Artworks
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/arts`,
    undefined,
    options
  );
