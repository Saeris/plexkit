import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const waitForAugmentationSchema = v.object({
  augmentationId: v.string(),
  /** Don't answer until it's done. */
  wait: v.exactOptional(v.boolean())
});

/**
 * ### [Wait until the server knows more about an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetMetadataAugmentationsAugmentation)
 *
 * **GET** `/library/metadata/augmentations/{augmentationId}`
 *
 * For `asyncAugmentMetadata` of `getMetadata`. Answers `404` if there's no such thing.
 */
export const waitForAugmentation: Fetcher<
  typeof waitForAugmentationSchema
> = async ({ augmentationId, wait }, options) =>
  send(
    `server`,
    `/library/metadata/augmentations/${toSegment(augmentationId)}`,
    { params: { wait } },
    options
  );
