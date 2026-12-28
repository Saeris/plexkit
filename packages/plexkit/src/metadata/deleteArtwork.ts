import * as v from "valibot";
import { artworkElementSchema } from "./types/ArtworkElement.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteArtworkSchema = v.object({
  ratingKey: v.string(),
  element: artworkElementSchema
});

/**
 * ### [Take a picture or the music off an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataDeleteElement)
 *
 * **DELETE** `/library/metadata/{ratingKey}/{element}`
 *
 * **Destructive.** What it had is gone, and the server won't look for another one.
 *
 * For the admin, and for whoever a playlist belongs to.
 */
export const deleteArtwork: Fetcher<typeof deleteArtworkSchema> = async (
  { ratingKey, element },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/${element}`,
    { method: `DELETE` },
    options
  );
