import * as v from "valibot";
import type { MetadataProviderGroups } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const updateMetadataProviderGroupSchema = v.object({
  /** The `id` of a `MetadataProviderGroup`. */
  groupId: v.number(),
  title: v.exactOptional(v.string())
});

/**
 * ### [Change what a group of metadata providers is called](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/putMetadataAgentProviderGroup)
 *
 * **PUT** `/media/providers/metadata/group/{groupId}`
 *
 * Only for the admin of the server.
 */
export const updateMetadataProviderGroup: Fetcher<
  typeof updateMetadataProviderGroupSchema,
  MetadataProviderGroups
> = async ({ groupId, title }, options) =>
  request(
    `server`,
    `/media/providers/metadata/group/${groupId}`,
    { method: `PUT`, params: { title } },
    options
  );
