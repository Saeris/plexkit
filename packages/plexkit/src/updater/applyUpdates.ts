import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const applyUpdatesSchema = v.object({
  /** Do it when the server does its chores, rather than now. */
  tonight: v.exactOptional(v.boolean()),
  /** Leave this version out instead. */
  skip: v.exactOptional(v.boolean())
});

/**
 * ### [Update the server](https://developer.plex.tv/pms/#tag/Updater/operation/updaterPutApply)
 *
 * **PUT** `/updater/apply`
 *
 * **Destructive.** The server stops, and with it whatever anyone is playing.
 *
 * Only for the admin of the server.
 */
export const applyUpdates: Fetcher<typeof applyUpdatesSchema> = async (
  { tonight, skip },
  options
) =>
  send(
    `server`,
    `/updater/apply`,
    { method: `PUT`, params: { tonight, skip } },
    options
  );
