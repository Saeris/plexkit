import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const updateSectionSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Plex needs it even if it stays the same. */
  agent: v.string(),
  name: v.exactOptional(v.string()),
  language: v.exactOptional(v.string()),
  scanner: v.exactOptional(v.string()),
  /** All of its folders, and not only new ones. */
  locations: v.exactOptional(v.array(v.string())),
  metadataAgentProviderGroupId: v.exactOptional(v.string()),
  /** Settings of the library, by the `id` of each `Preference`. */
  prefs: v.exactOptional(valuesSchema)
});

/**
 * ### [Change a library](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionPutSection)
 *
 * **PUT** `/library/sections/{sectionId}`
 *
 * **Destructive.** Files in a folder that isn't among the `locations` any more leave the library. The files themselves stay.
 *
 * Only for the admin of the server.
 *
 * The names of these are from Plex's docs. python-plexapi sends the folders as `location` instead of `locations` (seen on 2026-12-27).
 */
export const updateSection: Fetcher<typeof updateSectionSchema> = async (
  {
    sectionId,
    agent,
    name,
    language,
    scanner,
    locations,
    metadataAgentProviderGroupId,
    prefs
  },
  options
) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}`,
    {
      method: `PUT`,
      params: {
        ...toDeepParams(`prefs`, prefs),
        agent,
        name,
        language,
        scanner,
        metadataAgentProviderGroupId
      },
      repeated: { locations }
    },
    options
  );
