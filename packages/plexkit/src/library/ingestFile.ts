import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const ingestFileSchema = v.object({
  /** Where the file is. */
  url: v.exactOptional(v.string()),
  /** What to take its name from, if the `url` doesn't say. */
  virtualFilePath: v.exactOptional(v.string()),
  /** Whether to work out the hashes that subtitles are found by. */
  computeHashes: v.exactOptional(v.boolean()),
  /** Whether to keep a file that Plex doesn't recognize. */
  ingestNonMatches: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [Add a file without putting it in a library](https://developer.plex.tv/pms/#tag/Library/operation/libraryPostFile)
 *
 * **POST** `/library/file`
 *
 * Only for films and episodes.
 */
export const ingestFile: Fetcher<
  typeof ingestFileSchema,
  MetadataItems
> = async (
  { url, virtualFilePath, computeHashes, ingestNonMatches, page },
  options
) =>
  request(
    `server`,
    `/library/file`,
    {
      method: `POST`,
      params: { url, virtualFilePath, computeHashes, ingestNonMatches },
      headers: toPageHeaders(page)
    },
    options
  );
