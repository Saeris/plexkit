import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Check again whether the server can be reached from outside](https://developer.plex.tv/pms/#tag/General/operation/myPlexRefreshReachability)
 *
 * **PUT** `/myplex/refreshReachability`
 *
 * Only for the admin of the server.
 *
 * It goes on in the background. Ask `getServerAccount` until `reachabilityPending` is off.
 */
export const refreshReachability: Fetcher = async (options) =>
  send(`server`, `/myplex/refreshReachability`, { method: `PUT` }, options);
