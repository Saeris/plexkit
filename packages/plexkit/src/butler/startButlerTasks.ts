import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Start all chores that are due today](https://developer.plex.tv/pms/#tag/Butler/operation/butlerPostSlash)
 *
 * **POST** `/butler`
 *
 * Only for the admin of the server.
 *
 * Those that are set to run at a random time only start right away outside of the hours that the server has for them.
 */
export const startButlerTasks: Fetcher = async (options) =>
  send(`server`, `/butler`, { method: `POST` }, options);
