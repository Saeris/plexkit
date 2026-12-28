import type { ButlerTasks } from "./types/ButlerTask.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [List the chores of the server](https://developer.plex.tv/pms/#tag/Butler/operation/butlerGetSlash)
 *
 * **GET** `/butler`
 *
 * Only for the admin of the server.
 */
export const getButlerTasks: Fetcher<null, ButlerTasks> = async (options) =>
  request(`server`, `/butler`, undefined, options);
