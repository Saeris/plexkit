import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { SourceConnections } from "./types/SourceConnections.js";

export const getSourceConnectionsSchema = v.object({
  /** Which one, such as `server://` and its `machineIdentifier`. */
  source: v.string(),
  /** Ask plex.tv again, rather than going by what the server remembers. */
  refresh: v.exactOptional(v.boolean())
});

/**
 * ### [Find another server that this one knows](https://developer.plex.tv/pms/#tag/General/operation/securityGetResources)
 *
 * **GET** `/security/resources`
 *
 * The answer has a token for that server in it, which is a key to someone's account. Only takes the token of the admin, or a transient one that was made with it.
 */
export const getSourceConnections: Fetcher<
  typeof getSourceConnectionsSchema,
  SourceConnections
> = async ({ source, refresh }, options) =>
  request(
    `server`,
    `/security/resources`,
    { params: { source, refresh } },
    options
  );
