import * as v from "valibot";
import { pageSchema, toPageHeaders } from "../library/types/Page.js";
import type { Playlists } from "./types/Playlist.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { filtersSchema } from "../validations/filters.js";

export const getPlaylistsSchema = v.object({
  playlistType: v.exactOptional(v.picklist([`audio`, `video`, `photo`])),
  /** Only those that are a search, or with `false`, only those that aren't. */
  smart: v.exactOptional(v.boolean()),
  /** Only those that match, such as `{ "show.title": "Firefly" }`. See {@link filtersSchema}. */
  filters: v.exactOptional(filtersSchema),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [List someone's playlists](https://developer.plex.tv/pms/#tag/Playlist/operation/playlistGetSlash)
 *
 * **GET** `/playlists`
 */
export const getPlaylists: Fetcher<
  typeof getPlaylistsSchema,
  Playlists
> = async ({ playlistType, smart, filters, page }, options) =>
  request(
    `server`,
    `/playlists`,
    {
      params: { ...filters, playlistType, smart },
      headers: toPageHeaders(page)
    },
    options
  );
