import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Resource } from "./types/Resource.js";

export const getResourcesSchema = v.object({
  /** Adds addresses with a certificate that browsers accept, which a page on HTTPS can't do without. On unless it's turned off. */
  includeHttps: v.exactOptional(v.boolean()),
  /** Adds addresses that go through Plex, for servers that can't be reached any other way. On unless it's turned off. */
  includeRelay: v.exactOptional(v.boolean()),
  includeIPv6: v.exactOptional(v.boolean())
});

/**
 * ### List someone's servers and players
 *
 * **GET** `/resources`
 *
 * With the token of an account, it has that account's own servers and those that others share with it. Each comes with a token of its own and every address that it might answer at, which {@link findConnection} tries.
 */
export const getResources: Fetcher<
  typeof getResourcesSchema,
  Resource[]
> = async (
  { includeHttps = true, includeRelay = true, includeIPv6 },
  options
) =>
  request(
    `account`,
    `/resources`,
    { params: { includeHttps, includeRelay, includeIPv6 } },
    options
  );

/** Whether something in the list is a media server. */
export const isServer = ({ provides }: Pick<Resource, "provides">): boolean =>
  provides.split(`,`).includes(`server`);
