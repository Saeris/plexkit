import * as v from "valibot";
import type { MetadataItems } from "./types/MetadataItem.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getMetadataMatchesSchema = v.object({
  ratingKey: v.string(),
  /** What to look for, if not what it's called now. */
  title: v.exactOptional(v.string()),
  parentTitle: v.exactOptional(v.string()),
  year: v.exactOptional(v.pipe(v.number(), v.integer())),
  agent: v.exactOptional(v.string()),
  language: v.exactOptional(v.string()),
  /** Whether it's someone who's looking, rather than an app on its own. */
  manual: v.exactOptional(v.boolean())
});

/**
 * ### [Look for what an item could be](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetMatches)
 *
 * **PUT** `/library/metadata/{ratingKey}/matches`
 *
 * Only for the admin of the server.
 *
 * For someone to pick from when Plex got it wrong. `matchMetadata` takes what they've picked.
 */
export const getMetadataMatches: Fetcher<
  typeof getMetadataMatchesSchema,
  MetadataItems
> = async (
  { ratingKey, title, parentTitle, year, agent, language, manual },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/matches`,
    {
      method: `PUT`,
      params: { title, parentTitle, year, agent, language, manual }
    },
    options
  );
