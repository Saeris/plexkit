import * as v from "valibot";
import type { MetadataProviderGroups } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getMetadataProviderGroupSchema = v.object({
  /** The `id` of a `MetadataProviderGroup`. */
  groupId: v.number()
});

/**
 * ### [See one group of metadata providers](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/getMetadataAgentProviderGroup)
 *
 * **GET** `/media/providers/metadata/group/{groupId}`
 *
 * Only for the admin of the server.
 */
export const getMetadataProviderGroup: Fetcher<
  typeof getMetadataProviderGroupSchema,
  MetadataProviderGroups
> = async ({ groupId }, options) =>
  request(
    `server`,
    `/media/providers/metadata/group/${groupId}`,
    undefined,
    options
  );
