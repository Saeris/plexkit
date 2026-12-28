import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Have the server ask plex.tv what its owner's account includes](https://developer.plex.tv/pms/#tag/General/operation/myPlexRefreshFeatures)
 *
 * **PUT** `/myplex/refreshFeatures`
 *
 * Only for the admin of the server.
 */
export const refreshServerFeatures: Fetcher = async (options) =>
  send(`server`, `/myplex/refreshFeatures`, { method: `PUT` }, options);
