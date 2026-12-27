import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Pin } from "./types/Pin.js";

export const getPinSchema = v.object({ id: v.number() });

/**
 * ### See whether they've signed in
 *
 * **GET** `/pins/{id}`
 *
 * There's an `authToken` once they have. Plex says not to ask more than once a second. Once the PIN has run out, it answers `404`.
 */
export const getPin: Fetcher<typeof getPinSchema, Pin> = async (
  { id },
  options
) => request(`account`, `/pins/${id}`, undefined, options);
