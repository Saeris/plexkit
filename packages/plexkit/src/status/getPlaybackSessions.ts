import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { PlaybackSessions } from "./types/PlaybackSession.js";

export const getPlaybackSessionsSchema = v.object({
  page: v.exactOptional(pageSchema)
});

/**
 * ### [See who's playing what](https://developer.plex.tv/pms/#tag/Status/operation/statusGetSlash)
 *
 * **GET** `/status/sessions`
 *
 * Only for the admin of the server.
 */
export const getPlaybackSessions: Fetcher<
  typeof getPlaybackSessionsSchema,
  PlaybackSessions
> = async ({ page }, options) =>
  request(
    `server`,
    `/status/sessions`,
    { headers: toPageHeaders(page) },
    options
  );
