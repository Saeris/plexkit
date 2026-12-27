import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Home } from "./types/HomeUser.js";

/**
 * ### List who's in a Plex Home
 *
 * **GET** `/home/users`
 *
 * Plex doesn't document this one. It's known from open-source projects, and was checked to exist on 2026-12-27.
 */
export const getHomeUsers: Fetcher<null, Home> = async (options) =>
  request(`account`, `/home/users`, undefined, options);
