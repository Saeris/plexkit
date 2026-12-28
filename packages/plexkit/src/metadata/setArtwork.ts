import * as v from "valibot";
import { artworkElementSchema } from "./types/ArtworkElement.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const setArtworkSchema = v.object({
  ratingKey: v.string(),
  element: artworkElementSchema,
  /** An address on the web, one of the server's own that begins with `metadata://`, `media://` or `upload://`, or `default://` for what it had before. */
  url: v.string()
});

/**
 * ### [Pick a picture or the music of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutElement)
 *
 * **PUT** `/library/metadata/{ratingKey}/{element}`
 *
 * For the admin, and for whoever a playlist belongs to.
 */
export const setArtwork: Fetcher<typeof setArtworkSchema> = async (
  { ratingKey, element, url },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/${element}`,
    { method: `PUT`, params: { url } },
    options
  );
