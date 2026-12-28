import * as v from "valibot";
import type { MetadataProviders } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getMetadataProviderSchema = v.object({
  /** The `id` of a `MetadataProvider`. */
  providerId: v.number()
});

/**
 * ### [See one metadata provider](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/getMetadataAgentProvider)
 *
 * **GET** `/media/providers/metadata/{providerId}`
 *
 * Only for the admin of the server.
 */
export const getMetadataProvider: Fetcher<
  typeof getMetadataProviderSchema,
  MetadataProviders
> = async ({ providerId }, options) =>
  request(
    `server`,
    `/media/providers/metadata/${providerId}`,
    undefined,
    options
  );
