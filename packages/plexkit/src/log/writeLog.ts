import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const writeLogSchema = v.object({
  message: v.exactOptional(v.string()),
  /** `0` for an error, `1` for a warning, `2` for information, `3` for debugging and `4` for everything else. */
  level: v.exactOptional(v.picklist([0, 1, 2, 3, 4])),
  /** Where it's from, such as the name of your app. */
  source: v.exactOptional(v.string())
});

/**
 * ### [Write a line to the server's log](https://developer.plex.tv/pms/#tag/Log/operation/logPutSlash)
 *
 * **PUT** `/log`
 *
 * Only for the admin of the server.
 *
 * Don't put a token or anything private in it.
 */
export const writeLog: Fetcher<typeof writeLogSchema> = async (
  { message, level, source },
  options
) =>
  send(
    `server`,
    `/log`,
    { method: `PUT`, params: { message, level, source } },
    options
  );
