import * as v from "valibot";
import type { Artworks } from "./types/Artwork.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getRandomArtworksSchema = v.object({
  /** Only from these libraries, by the `key` of each `Section`. */
  sections: v.exactOptional(v.array(v.string()))
});

/**
 * ### [Get a hundred backgrounds, picked at random](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetRandomArtwork)
 *
 * **GET** `/library/randomArtwork`
 *
 * For a screen saver. Only has those of films, shows and artists that whoever's asking may see.
 */
export const getRandomArtworks: Fetcher<
  typeof getRandomArtworksSchema,
  Artworks
> = async ({ sections }, options) =>
  request(
    `server`,
    `/library/randomArtwork`,
    { params: { sections } },
    options
  );
