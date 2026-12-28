import * as v from "valibot";
import type { Grabbers } from "./types/Tuner.js";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getGrabbersSchema = v.object({
  /** Only those for this protocol, such as `livetv`. */
  protocol: v.exactOptional(v.string()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List what the server can talk to tuners with](https://developer.plex.tv/pms/#tag/Devices/operation/mediaGrabberGetSlash)
 *
 * **GET** `/media/grabbers`
 */
export const getGrabbers: Fetcher<typeof getGrabbersSchema, Grabbers> = async (
  { protocol, page },
  options
) =>
  request(
    `server`,
    `/media/grabbers`,
    { params: { protocol }, headers: toPageHeaders(page) },
    options
  );
