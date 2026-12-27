import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Sections } from "./types/Section.js";

/**
 * ### [List the libraries of a server](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetSections)
 *
 * **GET** `/library/sections/all`
 *
 * Only has those that the token's account is allowed to see.
 */
export const getSections: Fetcher<null, Sections> = async (options) =>
  request(`server`, `/library/sections/all`, undefined, options);
