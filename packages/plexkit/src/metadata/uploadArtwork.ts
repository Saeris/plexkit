import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { fileDataSchema } from "../validations/bytes.js";
import { artworkElementSchema } from "./types/ArtworkElement.js";

export const uploadArtworkSchema = v.object({
  ratingKey: v.string(),
  element: artworkElementSchema,
  /** Where it is on the web. Needs either this or the `data`. */
  url: v.exactOptional(v.string()),
  /** The file itself, which is a picture, or music for the `theme`. */
  data: v.exactOptional(fileDataSchema)
});

/**
 * ### [Give an item a new picture or music](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPostElement)
 *
 * **POST** `/library/metadata/{ratingKey}/{element}`
 *
 * For the admin, and for whoever a playlist belongs to.
 */
export const uploadArtwork: Fetcher<typeof uploadArtworkSchema> = async (
  { ratingKey, element, url, data },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/${element}`,
    {
      method: `POST`,
      params: { url },
      ...(data === undefined
        ? {}
        : { data, headers: { "Content-Type": `application/octet-stream` } })
    },
    options
  );
