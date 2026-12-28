import type { DownloadQueues } from "./types/DownloadQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [Get the download queue of this client](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueuePost)
 *
 * **POST** `/downloadQueue`
 *
 * Makes one if there's none. It belongs to the `identifier` of the client and to whoever's asking.
 */
export const createDownloadQueue: Fetcher<null, DownloadQueues> = async (
  options
) => request(`server`, `/downloadQueue`, { method: `POST` }, options);
