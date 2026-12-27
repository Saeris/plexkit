import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Tracks } from "./types/Track.js";

export const getTrackSchema = v.object({
  ratingKey: v.string(),
  /** Has the server look whether the files are still there, which is in the `exists` of each `Part`. */
  checkFiles: v.exactOptional(v.boolean())
});

/**
 * ### [See everything about a song](https://developer.plex.tv/pms/#tag/Content/operation/libraryMetadataGetSlash)
 *
 * **GET** `/library/metadata/{ratingKey}`
 *
 * It's a list with one song in it. Only this has the `Stream` entries, which lyrics are among.
 */
export const getTrack: Fetcher<typeof getTrackSchema, Tracks> = async (
  { ratingKey, checkFiles },
  options
) =>
  request(
    `server`,
    `/library/metadata/${encodeURIComponent(ratingKey)}`,
    { params: { checkFiles } },
    options
  );
