import * as v from "valibot";
import { artworkElementSchema } from "./types/ArtworkElement.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const openArtworkSchema = v.object({
  ratingKey: v.string(),
  element: artworkElementSchema,
  /** From the path in the item, so that a new picture isn't taken for the old one. */
  timestamp: v.number()
});

/**
 * ### [Read a picture or the music of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetElement)
 *
 * **GET** `/library/metadata/{ratingKey}/{element}/{timestamp}`
 *
 * The `thumb`, `art` and so on of an item are paths to this. `openTranscodedImage` takes those, and gets it in another size. If it's kept somewhere else on the web, the server answers with a redirect, which isn't followed, so it throws.
 */
export const openArtwork: Fetcher<typeof openArtworkSchema, Response> = async (
  { ratingKey, element, timestamp },
  options
) =>
  open(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/${element}/${timestamp}`,
    { headers: { Accept: "*/*" } },
    options
  );
