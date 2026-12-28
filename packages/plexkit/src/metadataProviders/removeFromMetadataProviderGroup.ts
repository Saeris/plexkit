import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const removeFromMetadataProviderGroupSchema = v.object({
  /** The `id` of a `MetadataProviderGroup`. */
  groupId: v.number(),
  /** The `id` of a `MetadataProvider`. */
  providerId: v.number()
});

/**
 * ### [Take a metadata provider out of a group](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/deleteMetadataAgentProviderGroupItem)
 *
 * **DELETE** `/media/providers/metadata/group/{groupId}/items/{providerId}`
 *
 * Only for the admin of the server.
 *
 * Answers `403` for the one that the group can't do without.
 */
export const removeFromMetadataProviderGroup: Fetcher<
  typeof removeFromMetadataProviderGroupSchema
> = async ({ groupId, providerId }, options) =>
  send(
    `server`,
    `/media/providers/metadata/group/${groupId}/items/${providerId}`,
    { method: `DELETE` },
    options
  );
