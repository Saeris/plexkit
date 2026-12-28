import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const deleteMediaProviderSchema = v.object({
  /** The `id` of a `MediaProvider`. */
  providerId: v.string()
});

/**
 * ### [Remove somewhere that media comes from](https://developer.plex.tv/pms/#tag/Provider/operation/deleteMediaProvider)
 *
 * **DELETE** `/media/providers/{providerId}`
 *
 * **Destructive.** It's gone for everyone who uses the server.
 */
export const deleteMediaProvider: Fetcher<
  typeof deleteMediaProviderSchema
> = async ({ providerId }, options) =>
  send(
    `server`,
    `/media/providers/${toSegment(providerId)}`,
    { method: `DELETE` },
    options
  );
