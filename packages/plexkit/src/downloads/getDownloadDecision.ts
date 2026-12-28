import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { TranscodeDecision } from "../transcoder/types/TranscodeDecision.js";

export const getDownloadDecisionSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number(),
  /** The `id` of a `DownloadItem`. */
  itemId: v.number()
});

/**
 * ### [See how the server is going to send an item](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueueGetQueueItemItemDecision)
 *
 * **GET** `/downloadQueue/{queueId}/item/{itemId}/decision`
 *
 * Answers `400` while it hasn't decided yet.
 */
export const getDownloadDecision: Fetcher<
  typeof getDownloadDecisionSchema,
  TranscodeDecision
> = async ({ queueId, itemId }, options) =>
  request(
    `server`,
    `/downloadQueue/${queueId}/item/${itemId}/decision`,
    undefined,
    options
  );
