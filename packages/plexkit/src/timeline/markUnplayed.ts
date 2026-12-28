import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { LIBRARY } from "../utils/library.js";

export const markUnplayedSchema = v.object({
  ratingKey: v.exactOptional(v.string()),
  uri: v.exactOptional(v.string()),
  /** Which provider it's from. It's the server's own libraries if it's not given. */
  identifier: v.exactOptional(v.string())
});

/**
 * ### [Mark something as not played](https://developer.plex.tv/pms/#tag/Timeline/operation/putUnscrobble)
 *
 * **PUT** `/:/unscrobble`
 *
 * Needs either `ratingKey` or `uri`.
 */
export const markUnplayed: Fetcher<typeof markUnplayedSchema> = async (
  { ratingKey, uri, identifier = LIBRARY },
  options
) =>
  send(
    `server`,
    `/:/unscrobble`,
    { method: `PUT`, params: { key: ratingKey, uri, identifier } },
    options
  );
