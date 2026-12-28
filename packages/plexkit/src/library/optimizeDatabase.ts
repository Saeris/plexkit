import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const optimizeDatabaseSchema = v.object({
  /** Don't wait until it's done. */
  async: v.exactOptional(v.boolean())
});

/**
 * ### [Tidy up the server's database](https://developer.plex.tv/pms/#tag/Library/operation/libraryPutOptimize)
 *
 * **PUT** `/library/optimize`
 *
 * Only for the admin of the server.
 *
 * The server is slow while that goes on.
 */
export const optimizeDatabase: Fetcher<typeof optimizeDatabaseSchema> = async (
  { async },
  options
) =>
  send(
    `server`,
    `/library/optimize`,
    { method: `PUT`, params: { async } },
    options
  );
