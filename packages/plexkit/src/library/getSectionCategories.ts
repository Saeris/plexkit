import * as v from "valibot";
import type { Artworks } from "./types/Artwork.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionCategoriesSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List the categories in a library](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetCategories)
 *
 * **GET** `/library/sections/{sectionId}/categories`
 */
export const getSectionCategories: Fetcher<
  typeof getSectionCategoriesSchema,
  Artworks
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/categories`,
    undefined,
    options
  );
