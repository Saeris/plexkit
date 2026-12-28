import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const removeDownloadItemsSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number(),
  /** One, or a list of them. */
  itemId: v.union([v.number(), v.array(v.number())])
});

/**
 * ### [Take items out of a download queue](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueueDeleteQueueItemsItem)
 *
 * **DELETE** `/downloadQueue/{queueId}/items/{itemId}`
 *
 * The library isn't touched.
 */
export const removeDownloadItems: Fetcher<
  typeof removeDownloadItemsSchema
> = async ({ queueId, itemId }, options) =>
  send(
    `server`,
    `/downloadQueue/${queueId}/items/${toSegment(itemId)}`,
    { method: `DELETE` },
    options
  );
