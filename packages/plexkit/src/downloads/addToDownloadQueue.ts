import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import {
  playerEntries,
  toPlayerHeaders,
  transcodeEntries
} from "../transcoder/types/TranscodeOptions.js";
import type { AddedDownloads } from "./types/DownloadItem.js";

export const addToDownloadQueueSchema = v.object({
  /** The `id` of a `DownloadQueue`. */
  queueId: v.number(),
  /** The `key` of each item, such as `/library/metadata/3`. */
  keys: v.array(v.string()),
  ...transcodeEntries,
  ...playerEntries
});

/**
 * ### [Add items to a download queue](https://developer.plex.tv/pms/#tag/Download-Queue/operation/downloadQueuePostQueueAdd)
 *
 * **POST** `/downloadQueue/{queueId}/add`
 *
 * The server converts them if they'd be too much for what's asked for here.
 */
export const addToDownloadQueue: Fetcher<
  typeof addToDownloadQueueSchema,
  AddedDownloads
> = async (
  {
    queueId,
    clientProfileName,
    clientProfileExtra,
    sessionIdentifier,
    model,
    platformVersion,
    ...params
  },
  options
) =>
  request(
    `server`,
    `/downloadQueue/${queueId}/add`,
    {
      method: `POST`,
      params,
      headers: toPlayerHeaders({
        clientProfileName,
        clientProfileExtra,
        sessionIdentifier,
        model,
        platformVersion
      })
    },
    options
  );
