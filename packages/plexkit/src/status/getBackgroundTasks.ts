import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { BackgroundTasks } from "./types/BackgroundTask.js";

/**
 * ### [See what the server converts in the background](https://developer.plex.tv/pms/#tag/Status/operation/statusGetBackground)
 *
 * **GET** `/status/sessions/background`
 *
 * Only for the admin of the server.
 */
export const getBackgroundTasks: Fetcher<null, BackgroundTasks> = async (
  options
) => request(`server`, `/status/sessions/background`, undefined, options);
