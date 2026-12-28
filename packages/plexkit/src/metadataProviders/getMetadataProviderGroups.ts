import type { MetadataProviderGroups } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [List the groups of metadata providers](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/getMetadataAgentProviderGroups)
 *
 * **GET** `/media/providers/metadata/group`
 *
 * Only for the admin of the server.
 */
export const getMetadataProviderGroups: Fetcher<
  null,
  MetadataProviderGroups
> = async (options) =>
  request(`server`, `/media/providers/metadata/group`, undefined, options);
