import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const detectAdsSchema = v.object({
  ratingKey: v.string()
});

/**
 * ### [Have the server find the ads in an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutAddetect)
 *
 * **PUT** `/library/metadata/{ratingKey}/addetect`
 *
 * Only for the admin of the server.
 */
export const detectAds: Fetcher<typeof detectAdsSchema> = async (
  { ratingKey },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/addetect`,
    { method: `PUT` },
    options
  );
