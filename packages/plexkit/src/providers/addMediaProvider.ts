import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const addMediaProviderSchema = v.object({
  url: v.string()
});

/**
 * ### [Add somewhere for media to come from](https://developer.plex.tv/pms/#tag/Provider/operation/postMediaProviders)
 *
 * **POST** `/media/providers`
 */
export const addMediaProvider: Fetcher<typeof addMediaProviderSchema> = async (
  { url },
  options
) =>
  send(
    `server`,
    `/media/providers`,
    { method: `POST`, params: { url } },
    options
  );
