import * as v from "valibot";
import type { MetadataProviderGroupItems } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const addToMetadataProviderGroupSchema = v.object({
  /** The `id` of a `MetadataProviderGroup`. */
  groupId: v.number(),
  /** The `id` of a `MetadataProvider`. */
  providerId: v.number(),
  /** The `id` of the `MetadataProviderGroupItem` to put it after, if it's in the group already. `-1` puts it first. */
  after: v.exactOptional(v.number())
});

/**
 * ### [Add a metadata provider to a group, or move it](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/putMetadataAgentProviderGroupItem)
 *
 * **PUT** `/media/providers/metadata/group/{groupId}/items/{providerId}`
 *
 * Only for the admin of the server.
 */
export const addToMetadataProviderGroup: Fetcher<
  typeof addToMetadataProviderGroupSchema,
  MetadataProviderGroupItems
> = async ({ groupId, providerId, after }, options) =>
  request(
    `server`,
    `/media/providers/metadata/group/${groupId}/items/${providerId}`,
    { method: `PUT`, params: { after } },
    options
  );
