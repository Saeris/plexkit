import { sleep } from "../utils/sleep.js";
import type { RequestData, RequestMethod } from "./request.js";

/** Where plex.tv answers for everything that has to do with accounts. Plex's docs use this host for all of their newer endpoints. */
export const accountEndpoint = "https://clients.plex.tv/api/v2/" as const;

/**
 * What Plex calls a client: one installation of your app. Plex shows these to people in their list of authorized devices, where they can also be removed.
 *
 * `identifier` has to stay the same for as long as someone uses the same installation, so make one up once (`crypto.randomUUID()`) and keep it. `product` should be the name of your app, and not that of any product of Plex.
 */
export interface PlexClient {
  readonly identifier: string;
  readonly product: string;
  readonly version?: string;
  readonly platform?: string;
  readonly device?: string;
  readonly deviceName?: string;
}

/** A Plex Media Server, at one of its addresses, and the token that it takes. */
export interface PlexServer {
  readonly uri: string;
  readonly token: string;
}

/** Whether a request is for plex.tv or for a media server. They take different tokens. */
export type RequestTarget = `account` | `server`;

/** What {@link PlexSession.fetch} needs to send one request. */
export interface SessionRequest {
  readonly method: RequestMethod;
  readonly body?: RequestData | null;
  readonly headers?: Readonly<Record<string, string>>;
  readonly signal?: AbortSignal;
}

/**
 * Responses worth another try. A server answers everything with a `503` and a `Retry-After` while it starts up, and plex.tv has a rate limit (`429`) that its docs don't put a number on. Everything else fails the same way every time.
 */
const retryableStatuses = new Set([429, 503]);

/** How long a `Retry-After` asks to wait, in ms, or `null` if there's none that can be read. */
const retryAfterMs = (response: Response): number | null => {
  const header = response.headers.get(`Retry-After`);
  if (header === null || header.trim() === ``) return null;
  const seconds = Number(header);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(header);
  return Number.isNaN(date) ? null : Math.max(0, date - Date.now());
};

/** HTTP headers can't hold anything but Latin-1, and an app's name or a device's can. Plex takes the same settings in the query as well, but those end up in logs. */
const toHeaderValue = (value: string): string =>
  value.replaceAll(/[^\u0020-\u007E]/gu, `?`);

/**
 * Who's asking, and what of. It holds the client's identity, a token for plex.tv and a media server with its own token.
 *
 * A token has no scopes: whoever has one can do all that its account can, which for the owner of a server is everything. So each is only ever sent to what it was issued for, over an address that's been checked, and no error has one in it. See "Keeping tokens safe" in the README for what else to do.
 *
 * The operations use the shared {@link plex} session unless they're given another one. Anything that acts for more than one person at a time, such as a web server, needs a session for each, or one of them would act as somebody else.
 */
export class PlexSession {
  /** How many more times to try after a `429` or `503`. */
  maxRetries: number = 3;
  /** How long to wait before that in ms, doubled each time, if the response doesn't say. */
  retryDelay: number = 500;
  /** The longest it waits because a response said so, in ms. Anything longer is up to the caller. */
  maxRetryDelay: number = 30_000;

  #client: PlexClient | null = null;
  #token: string | null = null;
  #server: PlexServer | null = null;

  constructor(options?: {
    client?: PlexClient;
    token?: string;
    server?: PlexServer;
  }) {
    if (options?.client) this.setClient(options.client);
    if (options?.token) this.setToken(options.token);
    if (options?.server) this.setServer(options.server);
  }

  /** Say what app this is, which Plex wants to know with every request. */
  setClient = (client: PlexClient): this => {
    if (client.identifier.length === 0 || client.product.length === 0) {
      throw new Error(`A Plex client needs an identifier and a product name`);
    }
    this.#client = client;
    return this;
  };

  /** Set the token of an account, for plex.tv. It's never sent to a media server, which takes the token in its own entry of `getResources`. */
  setToken = (token: string): this => {
    if (token.length === 0) {
      throw new Error(`Must provide a non-empty string to set the token`);
    }
    this.#token = token;
    return this;
  };

  /** Forget the token of the account, and keep the server. Reading from a server takes no more than that, so this is worth doing as soon as there's one. */
  clearToken = (): this => {
    this.#token = null;
    return this;
  };

  /** Pick the media server to talk to. */
  setServer = ({ uri, token }: PlexServer): this => {
    const { origin, protocol } = new URL(uri);
    if (protocol !== `https:` && protocol !== `http:`) {
      throw new Error(`A server's address begins with https:// or http://`);
    }
    if (token.length === 0) {
      throw new Error(`Must provide the token that the server takes`);
    }
    this.#server = { uri: origin, token };
    return this;
  };

  /** Forget both tokens and the server. The client stays, as it's the same app that signs in next. */
  clearSession = (): this => {
    this.#token = null;
    this.#server = null;
    return this;
  };

  get client(): PlexClient {
    if (!this.#client) {
      throw new Error(
        `Plex has to know what app this is. Call plex.setClient({ identifier, product }) first.`
      );
    }
    return this.#client;
  }

  /** Whether there's a token for plex.tv. */
  get hasToken(): boolean {
    return this.#token !== null;
  }

  /** The address of the server that's picked, if there's one. */
  get serverUri(): string | null {
    return this.#server?.uri ?? null;
  }

  /**
   * The full URL of a path. Paths on a media server mostly come from its own responses, and what's in those isn't up to us. One that leads anywhere else is refused, as the token would go there too.
   */
  resolve = (target: RequestTarget, path: string): URL => {
    if (target === `account`) {
      const url = new URL(path.replace(/^\//u, ``), accountEndpoint);
      if (!url.href.startsWith(accountEndpoint)) {
        throw new Error(`That path isn't on plex.tv`);
      }
      return url;
    }
    if (!this.#server) {
      throw new Error(
        `No Plex Media Server is set. Call plex.setServer({ uri, token }) first.`
      );
    }
    const url = new URL(path, this.#server.uri);
    if (url.origin !== this.#server.uri) {
      throw new Error(`That path isn't on the media server`);
    }
    return url;
  };

  /** Send a request, and try again if there's a reason to expect another answer. The last response is returned whatever its status. */
  fetch = async (
    target: RequestTarget,
    url: URL,
    init: SessionRequest
  ): Promise<Response> => {
    // Asked once more, as this could be called with any URL
    this.resolve(target, url.href);
    const token = target === `account` ? this.#token : this.#server?.token;
    const headers: Record<string, string> = {
      Accept: `application/json`,
      ...this.#identify(),
      ...(init.body ? { "Content-Type": `application/json` } : {}),
      ...init.headers,
      ...(token ? { "X-Plex-Token": token } : {})
    };

    for (let attempt = 0; ; attempt++) {
      const response = await fetch(url, {
        method: init.method,
        body: init.body,
        headers,
        signal: init.signal,
        // Whoever a response sends us on to would get the token too, as browsers and Node only leave out their own `Authorization` header
        redirect: `manual`,
        referrerPolicy: `no-referrer`
      });
      const wait = retryAfterMs(response) ?? this.retryDelay * 2 ** attempt;
      if (
        !retryableStatuses.has(response.status) ||
        attempt >= this.maxRetries ||
        wait > this.maxRetryDelay
      ) {
        return response;
      }
      // Lets go of the connection, which an unread body would hold on to
      await response.arrayBuffer();
      await sleep(wait, init.signal);
    }
  };

  #identify = (): Record<string, string> => {
    const { identifier, product, version, platform, device, deviceName } =
      this.client;
    const known = {
      "X-Plex-Client-Identifier": identifier,
      "X-Plex-Product": product,
      "X-Plex-Version": version,
      "X-Plex-Platform": platform,
      "X-Plex-Device": device,
      "X-Plex-Device-Name": deviceName
    };
    const headers: Record<string, string> = {};
    for (const [name, value] of Object.entries(known)) {
      if (value !== undefined) headers[name] = toHeaderValue(value);
    }
    return headers;
  };
}

/** The shared session, which every operation uses unless it's given another one. */
export const plex: PlexSession = new PlexSession();
