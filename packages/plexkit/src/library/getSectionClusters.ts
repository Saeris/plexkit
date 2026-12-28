import * as v from "valibot";
import type { Artworks } from "./types/Artwork.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionClustersSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string()
});

/**
 * ### [List the clusters in a library of photos](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetCluster)
 *
 * **GET** `/library/sections/{sectionId}/cluster`
 */
export const getSectionClusters: Fetcher<
  typeof getSectionClustersSchema,
  Artworks
> = async ({ sectionId }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/cluster`,
    undefined,
    options
  );
