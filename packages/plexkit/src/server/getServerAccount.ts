import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { ServerAccountStatus } from "./types/ServerAccount.js";

/**
 * ### [See whether the server is signed in and can be reached](https://developer.plex.tv/pms/#tag/General/operation/myPlexGetAccount)
 *
 * **GET** `/myplex/account`
 *
 * Only for the admin of the server.
 *
 * To find out whether a token has all of its owner's rights, use `isAdmin`, which asks for the same.
 */
export const getServerAccount: Fetcher<null, ServerAccountStatus> = async (
  options
) => request(`server`, `/myplex/account`, undefined, options);
