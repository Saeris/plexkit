import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { ServerAccountStatus } from "./types/ServerAccount.js";

/**
 * ### [Sign the server out of plex.tv](https://developer.plex.tv/pms/#tag/General/operation/myPlexDeleteAccount)
 *
 * **DELETE** `/myplex/account`
 *
 * **Destructive.** The server forgets its owner and everyone it's shared with, until someone claims it again.
 *
 * Only for the admin of the server.
 */
export const unclaimServer: Fetcher<null, ServerAccountStatus> = async (
  options
) => request(`server`, `/myplex/account`, { method: `DELETE` }, options);
