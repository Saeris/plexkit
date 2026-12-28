import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const deleteMetadataProviderSchema = v.object({
  /** The `id` of a `MetadataProvider`. */
  providerId: v.number()
});

/**
 * ### [Remove a metadata provider](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/deleteMetadataAgentProvider)
 *
 * **DELETE** `/media/providers/metadata/{providerId}`
 *
 * **Destructive.** It has to be added again to be used.
 *
 * Only for the admin of the server.
 *
 * Answers `403` while it's in a group.
 */
export const deleteMetadataProvider: Fetcher<
  typeof deleteMetadataProviderSchema
> = async ({ providerId }, options) =>
  send(
    `server`,
    `/media/providers/metadata/${providerId}`,
    { method: `DELETE` },
    options
  );
