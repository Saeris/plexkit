import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const writeLogLinesSchema = v.object({
  lines: v.array(
    v.object({
      message: v.string(),
      /** `0` for an error, `1` for a warning, `2` for information, `3` for debugging and `4` for everything else. */
      level: v.exactOptional(v.picklist([0, 1, 2, 3, 4])),
      /** Where it's from, such as the name of your app. */
      source: v.exactOptional(v.string())
    })
  )
});

/**
 * ### [Write many lines to the server's log](https://developer.plex.tv/pms/#tag/Log/operation/logPostSlash)
 *
 * **POST** `/log`
 *
 * Only for the admin of the server.
 *
 * Don't put a token or anything private in it.
 */
export const writeLogLines: Fetcher<typeof writeLogLinesSchema> = async (
  { lines },
  options
) =>
  send(
    `server`,
    `/log`,
    {
      method: `POST`,
      headers: { "Content-Type": `text/plain` },
      // Each line is what `writeLog` would have in its query
      data: lines
        .map((line) =>
          Object.entries(line)
            .map(([name, value]) => `${name}=${encodeURIComponent(value)}`)
            .join(`&`)
        )
        .join(`\n`)
    },
    options
  );
