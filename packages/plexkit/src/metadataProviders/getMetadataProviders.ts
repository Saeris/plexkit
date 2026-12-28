import * as v from "valibot";
import type { MetadataProviders } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const getMetadataProvidersSchema = v.object({
  /** Only those that know about these kinds of items. See `MetadataType`. */
  metadataTypes: v.exactOptional(v.array(v.pipe(v.number(), v.integer())))
});

/**
 * ### [List where titles, posters and the like come from](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/getMetadataAgentProviders)
 *
 * **GET** `/media/providers/metadata`
 *
 * Only for the admin of the server.
 */
export const getMetadataProviders: Fetcher<
  typeof getMetadataProvidersSchema,
  MetadataProviders
> = async ({ metadataTypes }, options) =>
  request(
    `server`,
    `/media/providers/metadata`,
    { params: { metadataTypes } },
    options
  );
