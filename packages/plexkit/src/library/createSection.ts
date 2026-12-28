import * as v from "valibot";
import type { SectionDetails } from "./types/SectionDetails.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { valuesSchema } from "../validations/values.js";

export const createSectionSchema = v.object({
  name: v.string(),
  /** Which kind of library. See `MetadataType`. */
  type: v.pipe(v.number(), v.integer()),
  /** Where to get titles, posters and the like from, such as `tv.plex.agents.music`. */
  agent: v.string(),
  /** Such as `en-US`. */
  language: v.string(),
  /** What to find files with, such as `Plex Music`. */
  scanner: v.exactOptional(v.string()),
  /** The folders on the server to look in. */
  locations: v.exactOptional(v.array(v.string())),
  metadataAgentProviderGroupId: v.exactOptional(v.string()),
  /** Settings of the library, by the `id` of each `Preference`. */
  prefs: v.exactOptional(valuesSchema),
  /** Whether the folders are within the one for uploads. */
  relative: v.exactOptional(v.boolean()),
  importFromiTunes: v.exactOptional(v.boolean())
});

/**
 * ### [Add a library](https://developer.plex.tv/pms/#tag/Library/operation/libraryPostSection)
 *
 * **POST** `/library/sections/all`
 *
 * Only for the admin of the server.
 *
 * The names of these are from Plex's docs. python-plexapi sends the folders as `location` instead of `locations` (seen on 2026-12-27).
 */
export const createSection: Fetcher<
  typeof createSectionSchema,
  SectionDetails
> = async (
  {
    name,
    type,
    agent,
    language,
    scanner,
    locations,
    metadataAgentProviderGroupId,
    prefs,
    relative,
    importFromiTunes
  },
  options
) =>
  request(
    `server`,
    `/library/sections/all`,
    {
      method: `POST`,
      params: {
        ...toDeepParams(`prefs`, prefs),
        name,
        type,
        agent,
        language,
        scanner,
        metadataAgentProviderGroupId,
        relative,
        importFromiTunes
      },
      repeated: { locations }
    },
    options
  );
