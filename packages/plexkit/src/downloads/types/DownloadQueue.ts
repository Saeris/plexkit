import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _downloadQueueSchema = v.object({
  id: v.number(),
  /** `deciding`, `waiting`, `processing`, `done` or `error`. */
  status: v.optional(v.string()),
  itemCount: v.optional(v.number())
});

export interface DownloadQueue extends v.InferOutput<
  typeof _downloadQueueSchema
> {}

/** What a client wants to have offline. */
export const downloadQueueSchema = schema<DownloadQueue>(_downloadQueueSchema);

const _downloadQueuesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    DownloadQueue: v.optional(v.array(downloadQueueSchema))
  })
});

export interface DownloadQueues extends v.InferOutput<
  typeof _downloadQueuesSchema
> {}

export const downloadQueuesSchema = schema<DownloadQueues>(
  _downloadQueuesSchema
);
