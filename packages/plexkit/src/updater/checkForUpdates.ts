import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const checkForUpdatesSchema = v.object({
  /** Also download it. */
  download: v.exactOptional(v.boolean())
});

/**
 * ### [Look for a newer version of the server](https://developer.plex.tv/pms/#tag/Updater/operation/updaterPutCheck)
 *
 * **PUT** `/updater/check`
 *
 * Only for the admin of the server.
 */
export const checkForUpdates: Fetcher<typeof checkForUpdatesSchema> = async (
  { download },
  options
) =>
  send(
    `server`,
    `/updater/check`,
    { method: `PUT`, params: { download } },
    options
  );
