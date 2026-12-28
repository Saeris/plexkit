import * as v from "valibot";
import type { DownloadQueues } from "./types/DownloadQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getDownloadQueueSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number()
});

/**
 * ### [See how a download queue is doing](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueueGetQueue)
 *
 * **GET** `/downloadQueue/{queueId}`
 */
export const getDownloadQueue: Fetcher<
  typeof getDownloadQueueSchema,
  DownloadQueues
> = async ({ queueId }, options) =>
  request(`server`, `/downloadQueue/${queueId}`, undefined, options);
