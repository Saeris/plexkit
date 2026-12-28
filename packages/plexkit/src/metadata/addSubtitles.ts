import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { fileDataSchema } from "../validations/bytes.js";

export const addSubtitlesSchema = v.object({
  ratingKey: v.string(),
  /** Where they are on the web. Needs either this or the `data`. */
  url: v.exactOptional(v.string()),
  /** The file itself. */
  data: v.exactOptional(fileDataSchema),
  title: v.exactOptional(v.string()),
  /** What kind of file it is, such as `srt`. */
  format: v.exactOptional(v.string()),
  language: v.exactOptional(v.string()),
  /** Whether they only have what's needed to follow, such as signs in another language. */
  forced: v.exactOptional(v.boolean()),
  hearingImpaired: v.exactOptional(v.boolean()),
  /** Which version of the item they're for, by the `id` of its `Media`. */
  mediaItemID: v.exactOptional(v.number())
});

/**
 * ### [Add subtitles to an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPostSubtitles)
 *
 * **POST** `/library/metadata/{ratingKey}/subtitles`
 *
 * Only for the admin of the server.
 *
 * Plex's docs list this as a `GET`, but also say that the file goes in the body of a post. python-plexapi sends a `POST` for this and a `GET` to look for subtitles (seen on 2026-12-27), so this does too. It hasn't been tried on a server.
 */
export const addSubtitles: Fetcher<typeof addSubtitlesSchema> = async (
  { ratingKey, data, ...params },
  options
) =>
  send(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/subtitles`,
    {
      method: `POST`,
      params,
      ...(data === undefined
        ? {}
        : { data, headers: { "Content-Type": `application/octet-stream` } })
    },
    options
  );
