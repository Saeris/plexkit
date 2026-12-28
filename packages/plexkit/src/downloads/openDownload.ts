import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openDownloadSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number(),
  /** The `id` of a `DownloadItem`. */
  itemId: v.number()
});

/**
 * ### [Read an item of a download queue](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueueGetQueueItemItemMedia)
 *
 * **GET** `/downloadQueue/{queueId}/item/{itemId}/media`
 *
 * Resolves as soon as it begins. Answers `503` while the item isn't ready, so wait until `getDownloadItem` says that it's `available`.
 */
export const openDownload: Fetcher<
  typeof openDownloadSchema,
  Response
> = async ({ queueId, itemId }, options) =>
  open(
    `server`,
    `/downloadQueue/${queueId}/item/${itemId}/media`,
    { headers: { Accept: "*/*" } },
    options
  );
