import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const selectStreamsSchema = v.object({
  /** The `id` of a `Part`. */
  partId: v.number(),
  /** The `id` of the `Stream` to hear. */
  audioStreamID: v.exactOptional(v.number()),
  /** The `id` of the `Stream` to read. `0` is for none. */
  subtitleStreamID: v.exactOptional(v.number()),
  /** Do the same for the other parts of the same version. */
  allParts: v.exactOptional(v.boolean())
});

/**
 * ### [Pick the sound and the subtitles of a file](https://developer.plex.tv/pms/#tag/Library/operation/libraryPutPartsPart)
 *
 * **PUT** `/library/parts/{partId}`
 *
 * For whoever's asking, and not for everyone.
 */
export const selectStreams: Fetcher<typeof selectStreamsSchema> = async (
  { partId, audioStreamID, subtitleStreamID, allParts },
  options
) =>
  send(
    `server`,
    `/library/parts/${partId}`,
    { method: `PUT`, params: { audioStreamID, subtitleStreamID, allParts } },
    options
  );
