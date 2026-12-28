import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const refreshMetadataSchema = v.object({
  ratingKey: v.string(),
  agent: v.exactOptional(v.string()),
  markUpdated: v.exactOptional(v.boolean())
});

/**
 * ### [Get titles, posters and the like for an item again](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutRefresh)
 *
 * **PUT** `/library/metadata/{ratingKey}/refresh`
 *
 * Only for the admin of the server.
 *
 * Fields that are locked stay as they are.
 */
export const refreshMetadata: Fetcher<typeof refreshMetadataSchema> = async (
  { ratingKey, agent, markUpdated },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/refresh`,
    { method: `PUT`, params: { agent, markUpdated } },
    options
  );
