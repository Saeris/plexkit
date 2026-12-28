import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const setMetadataPreferencesSchema = v.object({
  ratingKey: v.string(),
  prefs: valuesSchema
});

/**
 * ### [Change the settings of an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutPrefs)
 *
 * **PUT** `/library/metadata/{ratingKey}/prefs`
 *
 * Only for the admin of the server.
 *
 * Such as how a show sorts its episodes.
 */
export const setMetadataPreferences: Fetcher<
  typeof setMetadataPreferencesSchema
> = async ({ ratingKey, prefs }, options) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/prefs`,
    { method: `PUT`, params: { ...prefs } },
    options
  );
