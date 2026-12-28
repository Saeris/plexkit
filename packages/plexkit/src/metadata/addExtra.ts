import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const addExtraSchema = v.object({
  ratingKey: v.string(),
  url: v.string(),
  title: v.string(),
  /** What kind of extra it is. */
  extraType: v.exactOptional(v.pipe(v.number(), v.integer()))
});

/**
 * ### [Add a trailer or another extra to an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPostExtras)
 *
 * **POST** `/library/metadata/{ratingKey}/extras`
 *
 * Answers `503` unless the server's `AllowLegacyAgents` setting is on, or a library uses an old agent.
 */
export const addExtra: Fetcher<typeof addExtraSchema> = async (
  { ratingKey, url, title, extraType },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/extras`,
    { method: `POST`, params: { url, title, extraType } },
    options
  );
