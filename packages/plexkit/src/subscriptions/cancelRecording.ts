import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const cancelRecordingSchema = v.object({
  /** The `id` of a `GrabOperation`. */
  operationId: v.string()
});

/**
 * ### [Cancel a recording](https://developer.plex.tv/pms/#tag/Subscriptions/operation/mediaGrabberDeleteOperationsOperation)
 *
 * **DELETE** `/media/grabbers/operations/{operationId}`
 *
 * **Destructive.** What's under way stops. It's only canceled until the server restarts.
 */
export const cancelRecording: Fetcher<typeof cancelRecordingSchema> = async (
  { operationId },
  options
) =>
  send(
    `server`,
    `/media/grabbers/operations/${toSegment(operationId)}`,
    { method: `DELETE` },
    options
  );
