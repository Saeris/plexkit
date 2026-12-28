import type { MediaProviders } from "./types/MediaProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [List where media comes from](https://developer.plex.tv/pms/#tag/Provider/operation/getMediaProviders)
 *
 * **GET** `/media/providers`
 *
 * Such as the server's own libraries and the TV guide.
 */
export const getMediaProviders: Fetcher<null, MediaProviders> = async (
  options
) => request(`server`, `/media/providers`, undefined, options);
