import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { sendForActivity } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const reloadGuideSchema = v.object({
  /** The `key` of a `Dvr`. */
  dvrId: v.string()
});

/**
 * ### [Get the TV guide of a DVR again](https://developer.plex.tv/pms/#tag/DVRs/operation/livetvDvrPostReloadGuide)
 *
 * **POST** `/livetv/dvrs/{dvrId}/reloadGuide`
 *
 * Only for the admin of the server.
 *
 * Resolves with the `uuid` of an `Activity`, which `getActivities` says more about, or with `null` if the server didn't give one. A browser only shows it if the server lets it.
 */
export const reloadGuide: Fetcher<
  typeof reloadGuideSchema,
  string | null
> = async ({ dvrId }, options) =>
  sendForActivity(
    `server`,
    `/livetv/dvrs/${toSegment(dvrId)}/reloadGuide`,
    { method: `POST` },
    options
  );
