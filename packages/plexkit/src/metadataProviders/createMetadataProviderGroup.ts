import * as v from "valibot";
import type { MetadataProviderGroups } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const createMetadataProviderGroupSchema = v.object({
  title: v.string(),
  /** The `identifier` of the `MetadataProvider` that says what an item is. The others only add to it. */
  primaryIdentifier: v.string()
});

/**
 * ### [Make a group of metadata providers](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/postMetadataAgentProviderGroups)
 *
 * **POST** `/media/providers/metadata/group`
 *
 * Only for the admin of the server.
 */
export const createMetadataProviderGroup: Fetcher<
  typeof createMetadataProviderGroupSchema,
  MetadataProviderGroups
> = async ({ title, primaryIdentifier }, options) =>
  request(
    `server`,
    `/media/providers/metadata/group`,
    { method: `POST`, params: { title, primaryIdentifier } },
    options
  );
