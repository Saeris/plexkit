import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { UpdateStatus } from "./types/UpdateStatus.js";

/**
 * ### [See whether there's a newer version of the server](https://developer.plex.tv/pms/#tag/Updater/operation/updaterGetStatus)
 *
 * **GET** `/updater/status`
 *
 * Only for the admin of the server.
 *
 * The addresses to download it from can have a token in them, so don't log the answer.
 */
export const getUpdateStatus: Fetcher<null, UpdateStatus> = async (options) =>
  request(`server`, `/updater/status`, undefined, options);
