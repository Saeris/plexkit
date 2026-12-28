import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Stop looking for new files](https://developer.plex.tv/pms/#tag/Library/operation/libraryDeleteSectionsAllRefresh)
 *
 * **DELETE** `/library/sections/all/refresh`
 *
 * Only for the admin of the server.
 */
export const stopRefreshingSections: Fetcher = async (options) =>
  send(
    `server`,
    `/library/sections/all/refresh`,
    { method: `DELETE` },
    options
  );
