import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const cancelActivitySchema = v.object({
  /** Of the `Activity`. */
  uuid: v.string()
});

/**
 * ### [Stop something that the server is busy with](https://developer.plex.tv/pms/#tag/Activities/operation/activitiesDeleteActivity)
 *
 * **DELETE** `/activities/{uuid}`
 *
 * The admin can stop anything that's `cancellable`, and others only what's theirs.
 */
export const cancelActivity: Fetcher<typeof cancelActivitySchema> = async (
  { uuid },
  options
) =>
  send(
    `server`,
    `/activities/${toSegment(uuid)}`,
    { method: `DELETE` },
    options
  );
