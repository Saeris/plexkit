import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Identity } from "./types/Identity.js";

/**
 * ### See which server this is
 *
 * **GET** `/identity`
 *
 * It answers without looking at the token, so it's no way to tell whether that works.
 */
export const getIdentity: Fetcher<null, Identity> = async (options) =>
  request(`server`, `/identity`, undefined, options);
