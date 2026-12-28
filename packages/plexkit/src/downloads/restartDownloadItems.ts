import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const restartDownloadItemsSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number(),
  /** One, or a list of them. */
  itemId: v.union([v.number(), v.array(v.number())])
});

/**
 * ### [Have the server convert items again](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueuePostQueueItemsItemRestart)
 *
 * **POST** `/downloadQueue/{queueId}/items/{itemId}/restart`
 */
export const restartDownloadItems: Fetcher<
  typeof restartDownloadItemsSchema
> = async ({ queueId, itemId }, options) =>
  send(
    `server`,
    `/downloadQueue/${queueId}/items/${toSegment(itemId)}/restart`,
    { method: `POST` },
    options
  );
