import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Have the server put its rows together again](https://developer.plex.tv/pms/#tag/Library/operation/libraryDeleteCaches)
 *
 * **DELETE** `/library/caches`
 *
 * Only for the admin of the server.
 *
 * Nothing is lost. The next request for them takes longer.
 */
export const deleteLibraryCaches: Fetcher = async (options) =>
  send(`server`, `/library/caches`, { method: `DELETE` }, options);
