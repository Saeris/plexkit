import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const importPlaylistsSchema = v.object({
  /** Of an M3U file on the server, or of a folder with some in it. Each becomes a playlist that's called what the file is. */
  path: v.exactOptional(v.string()),
  /** With `false`, a file that was imported before becomes another playlist, with the date in its name. */
  force: v.exactOptional(v.boolean())
});

/**
 * ### [Import playlists from files on the server](https://developer.plex.tv/pms/#tag/Library-Playlists/operation/playlistPostUpload)
 *
 * **POST** `/playlists/upload`
 *
 * **Destructive.** Replaces what was imported from the same file before, unless `force` is off.
 *
 * Only for the admin of the server.
 */
export const importPlaylists: Fetcher<typeof importPlaylistsSchema> = async (
  { path, force },
  options
) =>
  send(
    `server`,
    `/playlists/upload`,
    { method: `POST`, params: { path, force } },
    options
  );
