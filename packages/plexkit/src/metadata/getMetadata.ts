import * as v from "valibot";
import type { MetadataItems } from "./types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getMetadataSchema = v.object({
  /** One, or a list of them. */
  ratingKey: v.union([v.string(), v.array(v.string())]),
  /** Look whether the files are still there and can be read. */
  checkFiles: v.exactOptional(v.boolean()),
  /** The same, without waiting for it. */
  asyncCheckFiles: v.exactOptional(v.boolean()),
  /** Only look whether the files are still there. */
  checkFileAvailability: v.exactOptional(v.boolean()),
  /** Go by what the server knows, without taking another look at the files. */
  skipRefresh: v.exactOptional(v.boolean()),
  /** Take another look at the files, without waiting for it. */
  asyncRefreshAnalysis: v.exactOptional(v.boolean()),
  /** Read the posters and the like next to the files again, without waiting for it. */
  asyncRefreshLocalMediaAgent: v.exactOptional(v.boolean()),
  /** Get more about it from plex.tv, without waiting for it. Only for the admin, and for one item at a time. */
  asyncAugmentMetadata: v.exactOptional(v.boolean()),
  /** How much more to get, together with `asyncAugmentMetadata`. */
  augmentCount: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Get what's left out unless it's asked for, such as `musicAnalysis`. */
  includeOptionalElements: v.exactOptional(v.array(v.string()))
});

/**
 * ### [See everything about an item](https://developer.plex.tv/pms/#tag/Content/operation/libraryMetadataGetSlash)
 *
 * **GET** `/library/metadata/{ratingKey}`
 *
 * Only this has the `MetadataStream` entries of each file. `getTrack` does the same with types for music.
 */
export const getMetadata: Fetcher<
  typeof getMetadataSchema,
  MetadataItems
> = async (
  {
    ratingKey,
    checkFiles,
    asyncCheckFiles,
    checkFileAvailability,
    skipRefresh,
    asyncRefreshAnalysis,
    asyncRefreshLocalMediaAgent,
    asyncAugmentMetadata,
    augmentCount,
    includeOptionalElements
  },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}`,
    {
      params: {
        checkFiles,
        asyncCheckFiles,
        checkFileAvailability,
        skipRefresh,
        asyncRefreshAnalysis,
        asyncRefreshLocalMediaAgent,
        asyncAugmentMetadata,
        augmentCount,
        includeOptionalElements
      }
    },
    options
  );
