import type { Activities } from "./types/Activity.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

/**
 * ### [List what the server is busy with](https://developer.plex.tv/pms/#tag/Activities/operation/activitiesGetSlash)
 *
 * **GET** `/activities`
 *
 * The admin gets all of it, and others only what's theirs.
 */
export const getActivities: Fetcher<null, Activities> = async (options) =>
  request(`server`, `/activities`, undefined, options);
