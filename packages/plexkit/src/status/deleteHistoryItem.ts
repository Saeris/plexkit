import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteHistoryItemSchema = v.object({
  /** The number at the end of its `historyKey`. */
  historyId: v.string()
});

/**
 * ### [Delete one entry of what was played](https://developer.plex.tv/pms/#tag/Status/operation/statusDeleteHistory)
 *
 * **DELETE** `/status/sessions/history/{historyId}`
 *
 * **Destructive.** It can't be brought back.
 *
 * Only for the admin of the server.
 */
export const deleteHistoryItem: Fetcher<
  typeof deleteHistoryItemSchema
> = async ({ historyId }, options) =>
  send(
    `server`,
    `/status/sessions/history/${toSegment(historyId)}`,
    { method: `DELETE` },
    options
  );
