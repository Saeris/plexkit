import type { Fetcher } from "../requests/Fetcher.js";
import { open, PlexApiError } from "../requests/request.js";

/** How a server turns down someone who isn't its admin. */
const REFUSALS = new Set([401, 403]);

/**
 * ### Find out whether a server's token has all of its owner's rights
 *
 * **GET** `/myplex/account`
 *
 * Asks for something that a server only tells its admin, and changes nothing. An app that keeps a token should do this first, and not keep one that can delete files or change the server's settings. A server answered a managed user with `403` when this was tried on 2026-12-27.
 *
 * It throws if the server says neither yes nor no, so that not knowing isn't taken for a no.
 */
export const isAdmin: Fetcher<null, boolean> = async (options) => {
  try {
    const response = await open(
      `server`,
      `/myplex/account`,
      undefined,
      options
    );
    await response.arrayBuffer();
    return true;
  } catch (error) {
    if (error instanceof PlexApiError && REFUSALS.has(error.status)) {
      return false;
    }
    throw error;
  }
};
