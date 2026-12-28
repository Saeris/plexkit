import * as v from "valibot";
import { pageSchema, toPageHeaders } from "./types/Page.js";
import type { MetadataItems } from "../metadata/types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const findMatchesSchema = v.object({
  /** Which kind of item. See `MetadataType`. */
  type: v.pipe(v.number(), v.integer()),
  title: v.exactOptional(v.string()),
  year: v.exactOptional(v.pipe(v.number(), v.integer())),
  guid: v.exactOptional(v.string()),
  /** Of the file on the server. */
  path: v.exactOptional(v.string()),
  /** The artist of an album, or the album of a song. */
  parentTitle: v.exactOptional(v.string()),
  /** The show of an episode, or the artist of a song. */
  grandparentTitle: v.exactOptional(v.string()),
  grandparentYear: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** The number of the season or the disc. */
  parentIndex: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** The number of the episode or the song. */
  index: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** When an episode was first on, as `2005-09-27`. */
  originallyAvailableAt: v.exactOptional(v.string()),
  /** Get everything about the best one, if it's a match. */
  includeFullMetadata: v.exactOptional(v.boolean()),
  /** Also get the show and the season of an episode. */
  includeAncestorMetadata: v.exactOptional(v.boolean()),
  /** Get what every source says. Plex answers with something else then, which it doesn't describe. */
  includeAlternateMetadataSources: v.exactOptional(v.boolean()),
  page: v.exactOptional(pageSchema)
});

/**
 * ### [Find the items that a description fits](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetMatches)
 *
 * **GET** `/library/matches`
 *
 * Each has a `score` from 0 to 100, and Plex takes anything over 85 for a match. Needs either a `path` or a `title`, or the `grandparentTitle` for an episode or a song.
 */
export const findMatches: Fetcher<
  typeof findMatchesSchema,
  MetadataItems
> = async (
  {
    type,
    title,
    year,
    guid,
    path,
    parentTitle,
    grandparentTitle,
    grandparentYear,
    parentIndex,
    index,
    originallyAvailableAt,
    includeFullMetadata,
    includeAncestorMetadata,
    includeAlternateMetadataSources,
    page
  },
  options
) =>
  request(
    `server`,
    `/library/matches`,
    {
      params: {
        type,
        title,
        year,
        guid,
        path,
        parentTitle,
        grandparentTitle,
        grandparentYear,
        parentIndex,
        index,
        originallyAvailableAt,
        includeFullMetadata,
        includeAncestorMetadata,
        includeAlternateMetadataSources
      },
      headers: toPageHeaders(page)
    },
    options
  );
