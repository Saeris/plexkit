import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const sendLogsToPapertrailSchema = v.object({
  /** For how long. */
  minutes: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Send the server's log to Papertrail](https://developer.plex.tv/pms/#tag/Log/operation/logPostPapertrail)
 *
 * **POST** `/log/networked`
 *
 * **Destructive.** The log goes to a company on the web, with all that's in it.
 *
 * Only for the admin of the server.
 */
export const sendLogsToPapertrail: Fetcher<
  typeof sendLogsToPapertrailSchema
> = async ({ minutes }, options) =>
  send(
    `server`,
    `/log/networked`,
    { method: `POST`, params: { minutes } },
    options
  );
