import { plex, PlexSession, type PlexServer } from "../requests/PlexSession.js";
import type { RequestOptions } from "../requests/request.js";
import { getIdentity } from "./getIdentity.js";
import type { Connection, Resource } from "./types/Resource.js";

export interface FindConnectionOptions extends RequestOptions {
  /** How long an address has to answer, in ms. A server's addresses at home are on the list wherever someone is, and those never answer from outside. */
  readonly patience?: number;
  /** Also try addresses without HTTPS, where anyone on the way can read the token. */
  readonly insecure?: boolean;
}

/**
 * Finds an address that a server can be reached at, for {@link PlexSession.setServer}.
 *
 * It asks at all of them at once and goes with the first that answers, which at home is the one in the same network. The way through Plex is slow, and only tried if there's no other.
 *
 * @throws When the server can't be reached at any of them.
 */
export const findConnection = async (
  {
    name,
    clientIdentifier,
    accessToken,
    connections = []
  }: Pick<
    Resource,
    "accessToken" | "clientIdentifier" | "connections" | "name"
  >,
  {
    signal,
    session = plex,
    patience = 5000,
    insecure = false
  }: FindConnectionOptions = {}
): Promise<PlexServer> => {
  if (!accessToken) throw new Error(`There's no token for ${name}`);
  const safe = connections.filter(
    ({ uri }) => insecure || uri.startsWith(`https:`)
  );

  const ask = async (
    { uri }: Connection,
    found: AbortSignal
  ): Promise<PlexServer> => {
    const server = { uri, token: accessToken };
    const attempt = new PlexSession({ client: session.client, server });
    attempt.maxRetries = 0;
    const { MediaContainer } = await getIdentity({
      session: attempt,
      signal: AbortSignal.any([
        found,
        AbortSignal.timeout(patience),
        ...(signal ? [signal] : [])
      ])
    });
    if (MediaContainer.machineIdentifier !== clientIdentifier) {
      throw new Error(`Another server answered at that address`);
    }
    return server;
  };

  const askAll = async (
    candidates: readonly Connection[]
  ): Promise<PlexServer | undefined> => {
    const found = new AbortController();
    try {
      return await Promise.any(
        candidates.map(async (candidate) => ask(candidate, found.signal))
      );
    } catch {
      signal?.throwIfAborted();
      return undefined;
    } finally {
      found.abort();
    }
  };

  const server =
    (await askAll(safe.filter(({ relay }) => !relay))) ??
    (await askAll(safe.filter(({ relay }) => relay)));
  if (!server) throw new Error(`${name} can't be reached right now`);
  return server;
};
