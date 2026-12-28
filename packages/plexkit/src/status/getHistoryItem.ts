import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { History } from "./types/HistoryItem.js";
import { toSegment } from "../utils/toSegment.js";

export const getHistoryItemSchema = v.object({
  /** The number at the end of its `historyKey`. */
  historyId: v.string()
});

/**
 * ### [See one entry of what was played](https://developer.plex.tv/pms/#tag/Status/operation/statusGetHistory)
 *
 * **GET** `/status/sessions/history/{historyId}`
 *
 * Only for the admin of the server.
 */
export const getHistoryItem: Fetcher<
  typeof getHistoryItemSchema,
  History
> = async ({ historyId }, options) =>
  request(
    `server`,
    `/status/sessions/history/${toSegment(historyId)}`,
    undefined,
    options
  );
