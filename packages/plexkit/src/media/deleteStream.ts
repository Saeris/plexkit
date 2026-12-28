import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const deleteStreamSchema = v.object({
  /** The `id` of a `Stream`. */
  streamId: v.number()
});

/**
 * ### [Delete subtitles](https://developer.plex.tv/pms/#tag/Library/operation/libraryDeleteStreamsStream)
 *
 * **DELETE** `/library/streams/{streamId}`
 *
 * **Destructive.** Deletes the file from the disk, if the subtitles are next to the video.
 *
 * Only for subtitles that were downloaded, and for those next to the video if the server's owner has allowed for media to be deleted.
 */
export const deleteStream: Fetcher<typeof deleteStreamSchema> = async (
  { streamId },
  options
) =>
  send(`server`, `/library/streams/${streamId}`, { method: `DELETE` }, options);
