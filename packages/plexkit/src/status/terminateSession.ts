import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const terminateSessionSchema = v.object({
  /** The `id` in the `Session` of a `PlaybackSession`. */
  sessionId: v.string(),
  /** What to tell them. */
  reason: v.exactOptional(v.string())
});

/**
 * ### [Stop what someone is playing](https://developer.plex.tv/pms/#tag/Status/operation/statusPostTerminate)
 *
 * **POST** `/status/sessions/terminate`
 *
 * Only for the admin of the server.
 */
export const terminateSession: Fetcher<typeof terminateSessionSchema> = async (
  { sessionId, reason },
  options
) =>
  send(
    `server`,
    `/status/sessions/terminate`,
    { method: `POST`, params: { sessionId, reason } },
    options
  );
