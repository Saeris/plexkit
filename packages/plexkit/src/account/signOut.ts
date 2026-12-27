import type { Fetcher } from "../requests/Fetcher.js";
import { plex } from "../requests/PlexSession.js";
import { request } from "../requests/request.js";

/**
 * ### Sign out
 *
 * **DELETE** `/users/signout`
 *
 * Plex stops taking the account's token, and the session forgets it, even if Plex can't be reached. Plex doesn't document this one. It's known from python-plexapi, and was checked to exist on 2026-12-27.
 */
export const signOut: Fetcher = async (options) => {
  try {
    await request(`account`, `/users/signout`, { method: `DELETE` }, options);
  } finally {
    (options?.session ?? plex).clearToken();
  }
};
