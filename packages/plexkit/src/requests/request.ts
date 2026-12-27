import { isObject } from "../utils/isObject.js";
import { addParams, type RequestParams } from "./addParams.js";
import { plex, type PlexSession, type RequestTarget } from "./PlexSession.js";

export type RequestBody = object | null | undefined;

export type RequestMethod = `DELETE` | `GET` | `POST` | `PUT`;

/** What every operation takes as its last argument. */
export interface RequestOptions {
  /** Gives up on the request, whether it's under way or waiting to be tried again. */
  readonly signal?: AbortSignal;
  /** Whom to act for, instead of the shared `plex` session. */
  readonly session?: PlexSession;
}

/** Everything about a request that isn't up to the caller of an operation. */
export interface RequestDetails {
  readonly method?: RequestMethod;
  readonly params?: RequestParams;
  readonly body?: RequestBody;
  readonly headers?: Readonly<Record<string, string>>;
}

/**
 * Thrown when Plex answers with anything but success. `code` is plex.tv's own number for what went wrong, and `0` if it didn't give one.
 *
 * The message has the method and the path in it, and never the query or a header, so it's fine to log.
 */
export class PlexApiError extends Error {
  readonly status: number;
  readonly code: number;

  constructor(
    status: number,
    code: number,
    reason: string,
    { method, path }: { method: RequestMethod; path: string }
  ) {
    super(`Plex answered ${status} (${code}) to ${method} ${path}: ${reason}`);
    this.name = `PlexApiError`;
    this.status = status;
    this.code = code;
  }
}

/** Finds out what went wrong. plex.tv answers with a list of `errors`, while a media server mostly has a page of HTML. */
const explain = async (
  response: Response
): Promise<{ code: number; reason: string }> => {
  const unknown = { code: 0, reason: response.statusText };
  try {
    const body: unknown = await response.json();
    const [first]: unknown[] =
      isObject(body) && Array.isArray(body.errors) ? body.errors : [];
    if (!isObject(first)) return unknown;
    return {
      code: typeof first.code === `number` ? first.code : unknown.code,
      reason: typeof first.message === `string` ? first.message : unknown.reason
    };
  } catch {
    return unknown;
  }
};

/** Send a request, and get the response as it is, for a file that's too large to hold on to. Throws a {@link PlexApiError} if it isn't a success. */
export const open = async (
  target: RequestTarget,
  path: string,
  { method = `GET`, params = {}, body, headers }: RequestDetails = {},
  { signal, session = plex }: RequestOptions = {}
): Promise<Response> => {
  const url = addParams(session.resolve(target, path), params);
  const response = await session.fetch(target, url, {
    method,
    headers,
    signal,
    body: body ? JSON.stringify(body) : undefined
  });
  if (response.ok) return response;
  const { code, reason } = await explain(response);
  throw new PlexApiError(response.status, code, reason, {
    method,
    path: url.pathname
  });
};

/** Send a request, and read the JSON that comes back, or nothing if there's none. */
export const request = async <T>(
  target: RequestTarget,
  path: string,
  details?: RequestDetails,
  options?: RequestOptions
): Promise<T> => {
  const response = await open(target, path, details, options);
  const text = await response.text();
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- `toValidated` is there to check it
  return (text === `` ? undefined : JSON.parse(text)) as T;
};
