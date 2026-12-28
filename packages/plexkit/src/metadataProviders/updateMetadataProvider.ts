import * as v from "valibot";
import type { MetadataProviders } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const updateMetadataProviderSchema = v.object({
  /** The `id` of a `MetadataProvider`. */
  providerId: v.number(),
  uri: v.exactOptional(v.string())
});

/**
 * ### [Say that a metadata provider is somewhere else now](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/putMetadataAgentProvider)
 *
 * **PUT** `/media/providers/metadata/{providerId}`
 *
 * Only for the admin of the server.
 */
export const updateMetadataProvider: Fetcher<
  typeof updateMetadataProviderSchema,
  MetadataProviders
> = async ({ providerId, uri }, options) =>
  request(
    `server`,
    `/media/providers/metadata/${providerId}`,
    { method: `PUT`, params: { uri } },
    options
  );
