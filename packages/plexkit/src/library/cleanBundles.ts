import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Clear out posters and the like that nothing uses any more](https://developer.plex.tv/pms/#tag/Library/operation/libraryPutCleanBundles)
 *
 * **PUT** `/library/clean/bundles`
 *
 * **Destructive.** What's cleared out is deleted from the server.
 *
 * Only for the admin of the server.
 */
export const cleanBundles: Fetcher = async (options) =>
  send(`server`, `/library/clean/bundles`, { method: `PUT` }, options);
