import type { Tuners } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [Look for tuners in the server's network](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberPostDeviceDiscover)
 *
 * **POST** `/media/grabbers/devices/discover`
 *
 * Only for the admin of the server.
 */
export const discoverTuners: Fetcher<null, Tuners> = async (options) =>
  request(
    `server`,
    `/media/grabbers/devices/discover`,
    { method: `POST` },
    options
  );
