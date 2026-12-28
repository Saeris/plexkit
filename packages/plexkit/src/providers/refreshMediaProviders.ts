import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

/**
 * ### [Look again at what the providers can do](https://developer.plex.tv/pms/#tag/Provider/operation/postMediaProvidersRefresh)
 *
 * **POST** `/media/providers/refresh`
 */
export const refreshMediaProviders: Fetcher = async (options) =>
  send(`server`, `/media/providers/refresh`, { method: `POST` }, options);
