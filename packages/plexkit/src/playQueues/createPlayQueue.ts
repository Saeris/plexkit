import * as v from "valibot";
import type { PlayQueue } from "./types/PlayQueue.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";

export const createPlayQueueSchema = v.object({
  type: v.picklist([`audio`, `video`, `photo`]),
  /** What to add, such as `server://{machineIdentifier}/com.plexapp.plugins.library/library/metadata/{ratingKey}`. See [Sources](https://developer.plex.tv/pms/#section/API-Info/Sources). */
  uri: v.exactOptional(v.string()),
  /** The `ratingKey` of a playlist to play. */
  playlistID: v.exactOptional(v.string()),
  /** The `key` of the item to begin with, if it isn't the first. */
  key: v.exactOptional(v.string()),
  shuffle: v.exactOptional(v.boolean()),
  /** Begin again from the start to fill the list, if it's shorter than what was asked for. */
  repeat: v.exactOptional(v.boolean()),
  /** Go on with what comes after it, such as the next episodes. */
  continuous: v.exactOptional(v.boolean()),
  /** How many trailers to show before a film. Leave it out for someone who's in the middle of it. */
  extrasPrefixCount: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Whether to get photos from the albums within an album. On unless it's turned off. */
  recursive: v.exactOptional(v.boolean()),
  /** Begin a show with the episode that they're at. */
  onDeck: v.exactOptional(v.boolean())
});

/**
 * ### [Begin to play something](https://developer.plex.tv/pms/#tag/Play-Queue/operation/playQueuePostSlash)
 *
 * **POST** `/playQueues`
 *
 * Needs either a `uri` or a `playlistID`.
 */
export const createPlayQueue: Fetcher<
  typeof createPlayQueueSchema,
  PlayQueue
> = async (
  {
    type,
    uri,
    playlistID,
    key,
    shuffle,
    repeat,
    continuous,
    extrasPrefixCount,
    recursive,
    onDeck
  },
  options
) =>
  request(
    `server`,
    `/playQueues`,
    {
      method: `POST`,
      params: {
        type,
        uri,
        playlistID,
        key,
        shuffle,
        repeat,
        continuous,
        extrasPrefixCount,
        recursive,
        onDeck
      }
    },
    options
  );
