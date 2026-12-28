import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Stop all chores](https://developer.plex.tv/pms/#tag/Butler/operation/butlerDeleteSlash)
 *
 * **DELETE** `/butler`
 *
 * Only for the admin of the server.
 */
export const stopButlerTasks: Fetcher = async (options) =>
  send(`server`, `/butler`, { method: `DELETE` }, options);
