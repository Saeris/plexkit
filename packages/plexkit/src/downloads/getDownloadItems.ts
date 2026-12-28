import * as v from "valibot";
import type { DownloadItems } from "./types/DownloadItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getDownloadItemsSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number()
});

/**
 * ### [List what's in a download queue](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueueGetQueueItems)
 *
 * **GET** `/downloadQueue/{queueId}/items`
 */
export const getDownloadItems: Fetcher<
  typeof getDownloadItemsSchema,
  DownloadItems
> = async ({ queueId }, options) =>
  request(`server`, `/downloadQueue/${queueId}/items`, undefined, options);
