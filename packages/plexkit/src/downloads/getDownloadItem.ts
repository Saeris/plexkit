import * as v from "valibot";
import type { DownloadItems } from "./types/DownloadItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getDownloadItemSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number(),
  /** One, or a list of them. */
  itemId: v.union([v.number(), v.array(v.number())])
});

/**
 * ### [See how items of a download queue are doing](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueueGetQueueItemsItem)
 *
 * **GET** `/downloadQueue/{queueId}/items/{itemId}`
 */
export const getDownloadItem: Fetcher<
  typeof getDownloadItemSchema,
  DownloadItems
> = async ({ queueId, itemId }, options) =>
  request(
    `server`,
    `/downloadQueue/${queueId}/items/${toSegment(itemId)}`,
    undefined,
    options
  );
