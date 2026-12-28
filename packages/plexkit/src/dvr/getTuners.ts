import * as v from "valibot";
import type { Tuners } from "./types/Tuner.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getTunersSchema = v.object({
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List the tuners](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberGetDevices)
 *
 * **GET** `/media/grabbers/devices`
 *
 * Only for the admin of the server.
 */
export const getTuners: Fetcher<typeof getTunersSchema, Tuners> = async (
  { page },
  options
) =>
  request(
    `server`,
    `/media/grabbers/devices`,
    { headers: toPageHeaders(page) },
    options
  );
