import * as v from "valibot";
import type { MetadataProviders } from "./types/MetadataProvider.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const addMetadataProviderSchema = v.object({
  /** Where it is. The server asks there for what it can do. */
  uri: v.string()
});

/**
 * ### [Add a metadata provider](https://developer.plex.tv/pms/#tag/Metadata-Agents/operation/postMetadataAgentProviders)
 *
 * **POST** `/media/providers/metadata`
 *
 * Only for the admin of the server.
 */
export const addMetadataProvider: Fetcher<
  typeof addMetadataProviderSchema,
  MetadataProviders
> = async ({ uri }, options) =>
  request(
    `server`,
    `/media/providers/metadata`,
    { method: `POST`, params: { uri } },
    options
  );
