import * as v from "valibot";
import type { MetadataTree } from "./types/MetadataTree.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getMetadataTreeSchema = v.object({
  ratingKey: v.string()
});

/**
 * ### [Get an item with everything that's in it](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetTree)
 *
 * **GET** `/library/metadata/{ratingKey}/tree`
 *
 * Such as a show with its seasons, and those with their episodes. It has fields of its own, which aren't those of a `MetadataItem`.
 */
export const getMetadataTree: Fetcher<
  typeof getMetadataTreeSchema,
  MetadataTree
> = async ({ ratingKey }, options) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/tree`,
    undefined,
    options
  );
