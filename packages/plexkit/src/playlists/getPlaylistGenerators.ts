import * as v from "valibot";
import type { PlaylistGenerators } from "./types/PlaylistGenerator.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getPlaylistGeneratorsSchema = v.object({
  /** The `ratingKey` of the playlist. */
  playlistId: v.string()
});

/**
 * ### [See where the items of a playlist come from](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistGetGenerators)
 *
 * **GET** `/playlists/{playlistId}/generators`
 */
export const getPlaylistGenerators: Fetcher<
  typeof getPlaylistGeneratorsSchema,
  PlaylistGenerators
> = async ({ playlistId }, options) =>
  request(
    `server`,
    `/playlists/${toSegment(playlistId)}/generators`,
    undefined,
    options
  );
