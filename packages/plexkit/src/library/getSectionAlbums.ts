import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getSectionAlbumsSchema = v.object({
  /** The `key` of a `Section` whose `type` is `artist`. */
  sectionId: v.string(),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List all albums in a library](https://developer.plex.tv/pms/#tag/Content/operation/librarySectionGetAlbums)
 *
 * **GET** `/library/sections/{sectionId}/albums`
 *
 * `getAlbums` can filter and sort them as well.
 */
export const getSectionAlbums: Fetcher<
  typeof getSectionAlbumsSchema,
  MetadataItems
> = async ({ sectionId, page }, options) =>
  request(
    `server`,
    `/library/sections/${toSegment(sectionId)}/albums`,
    { headers: toPageHeaders(page) },
    options
  );
