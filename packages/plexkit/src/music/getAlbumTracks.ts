import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Tracks } from "./types/Track.js";

export const getAlbumTracksSchema = v.object({
  /** Of the album. */
  ratingKey: v.string()
});

/**
 * ### List the songs on an album
 *
 * **GET** `/library/metadata/{ratingKey}/children`
 *
 * In the order of the album. Plex's docs don't have this one, though every client uses it.
 */
export const getAlbumTracks: Fetcher<
  typeof getAlbumTracksSchema,
  Tracks
> = async ({ ratingKey }, options) =>
  request(
    `server`,
    `/library/metadata/${encodeURIComponent(ratingKey)}/children`,
    undefined,
    options
  );
