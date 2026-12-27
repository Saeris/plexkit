import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { plex, PlexSession } from "../requests/PlexSession.js";
import { request } from "../requests/request.js";
import { getResources } from "../server/getResources.js";
import type { Resource } from "../server/types/Resource.js";

export const getResourcesAsSchema = v.object({
  /** The `uuid` of a `HomeUser`, and not their `id`, which Plex answers with a `404` to. */
  uuid: v.string(),
  /** Their PIN, if they have one. */
  pin: v.exactOptional(v.string())
});

/**
 * ### List the servers that someone else in the Home can see
 *
 * **POST** `/home/users/{uuid}/switch`, then **GET** `/resources`
 *
 * This is the way to get at a server with less than all of its owner's rights. Plex has no tokens that can only read, but a managed user isn't the admin of any server, and only sees the libraries that they were given. The `accessToken` of a server in this list is theirs, so an app that keeps nothing else can't do more than they can.
 *
 * What Plex answers to the switch is a token for all of plex.tv, possibly one that can switch back. So it's not handed out, and is forgotten as soon as the list is there.
 *
 * Plex doesn't document the switch. It's known from open-source projects, and was checked to exist on 2026-12-27.
 */
export const getResourcesAs: Fetcher<
  typeof getResourcesAsSchema,
  Resource[]
> = async ({ uuid, pin }, { signal, session = plex } = {}) => {
  const { authToken } = await request<{ authToken?: string | null }>(
    `account`,
    `/home/users/${encodeURIComponent(uuid)}/switch`,
    { method: `POST`, params: { pin } },
    { signal, session }
  );
  if (!authToken) throw new Error(`Plex didn't switch to that user`);
  return getResources(
    {},
    {
      signal,
      session: new PlexSession({ client: session.client, token: authToken })
    }
  );
};
