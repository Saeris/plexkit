import * as v from "valibot";
import type { Tuners } from "./types/Tuner.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const addTunerSchema = v.object({
  uri: v.exactOptional(v.string())
});

/**
 * ### [Add a tuner by its address](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberPostDevices)
 *
 * **POST** `/media/grabbers/devices`
 *
 * Only for the admin of the server.
 */
export const addTuner: Fetcher<typeof addTunerSchema, Tuners> = async (
  { uri },
  options
) =>
  request(
    `server`,
    `/media/grabbers/devices`,
    { method: `POST`, params: { uri } },
    options
  );
