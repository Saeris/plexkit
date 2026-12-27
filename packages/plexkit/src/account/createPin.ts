import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { Pin } from "./types/Pin.js";

export const createPinSchema = v.object({
  /** A long code that's passed on by a link, and lasts longer. Without it, it's four letters for someone to type in at plex.tv/link. */
  strong: v.exactOptional(v.boolean())
});

/**
 * ### Begin to sign someone in
 *
 * **POST** `/pins`
 *
 * Send them to {@link authUrl} with the `code` that comes back, and ask {@link getPin} whether they've approved it.
 */
export const createPin: Fetcher<typeof createPinSchema, Pin> = async (
  { strong = true },
  options
) =>
  request(`account`, `/pins`, { method: `POST`, params: { strong } }, options);
