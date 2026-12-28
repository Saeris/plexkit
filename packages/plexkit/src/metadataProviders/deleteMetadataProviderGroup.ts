import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const deleteMetadataProviderGroupSchema = v.object({
  /** The `id` of a `MetadataProviderGroup`. */
  groupId: v.number()
});

/**
 * ### [Delete a group of metadata providers](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/deleteMetadataAgentProviderGroup)
 *
 * **DELETE** `/media/providers/metadata/group/{groupId}`
 *
 * **Destructive.** The providers in it stay.
 *
 * Only for the admin of the server.
 */
export const deleteMetadataProviderGroup: Fetcher<
  typeof deleteMetadataProviderGroupSchema
> = async ({ groupId }, options) =>
  send(
    `server`,
    `/media/providers/metadata/group/${groupId}`,
    { method: `DELETE` },
    options
  );
