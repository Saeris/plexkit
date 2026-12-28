import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _addedDownloadSchema = v.object({
  /** What to ask for it with. */
  id: v.number(),
  key: v.optional(v.string())
});

export interface AddedDownload extends v.InferOutput<
  typeof _addedDownloadSchema
> {}

/** Something that was added to a queue, or was there already. */
export const addedDownloadSchema = schema<AddedDownload>(_addedDownloadSchema);

const _addedDownloadsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    AddedQueueItems: v.optional(v.array(addedDownloadSchema))
  })
});

export interface AddedDownloads extends v.InferOutput<
  typeof _addedDownloadsSchema
> {}

export const addedDownloadsSchema = schema<AddedDownloads>(
  _addedDownloadsSchema
);

const _downloadDecisionSchema = v.object({
  mdeDecisionCode: v.optional(v.number()),
  mdeDecisionText: v.optional(v.string()),
  availableBandwidth: v.optional(v.number()),
  generalDecisionCode: v.optional(v.number()),
  generalDecisionText: v.optional(v.string()),
  directPlayDecisionCode: v.optional(v.number()),
  directPlayDecisionText: v.optional(v.string()),
  transcodeDecisionCode: v.optional(v.number()),
  transcodeDecisionText: v.optional(v.string())
});

export interface DownloadDecision extends v.InferOutput<
  typeof _downloadDecisionSchema
> {}

/** How the server is going to send an item. */
export const downloadDecisionSchema = schema<DownloadDecision>(
  _downloadDecisionSchema
);

const _downloadTranscodeSchema = v.object({
  key: v.optional(v.string()),
  throttled: v.optional(v.boolean()),
  complete: v.optional(v.boolean()),
  progress: v.optional(v.number()),
  size: v.optional(v.number()),
  speed: v.optional(v.number()),
  error: v.optional(v.boolean()),
  duration: v.optional(v.number()),
  context: v.optional(v.string()),
  sourceVideoCodec: v.optional(v.string()),
  sourceAudioCodec: v.optional(v.string()),
  protocol: v.optional(v.string()),
  transcodeHwRequested: v.optional(v.boolean()),
  transcodeHwFullPipeline: v.optional(v.boolean())
});

export interface DownloadTranscode extends v.InferOutput<
  typeof _downloadTranscodeSchema
> {}

/** How far along the server is with converting an item. */
export const downloadTranscodeSchema = schema<DownloadTranscode>(
  _downloadTranscodeSchema
);

const _downloadItemSchema = v.object({
  id: v.number(),
  queueId: v.optional(v.number()),
  key: v.optional(v.string()),
  /** `deciding`, `waiting`, `processing`, `available`, `error` or `expired`. It can only be read while it's `available`. */
  status: v.optional(v.string()),
  error: v.optional(v.string()),
  DecisionResult: v.optional(downloadDecisionSchema),
  TranscodeSession: v.optional(downloadTranscodeSchema)
});

export interface DownloadItem extends v.InferOutput<
  typeof _downloadItemSchema
> {}

/** One item in a queue. */
export const downloadItemSchema = schema<DownloadItem>(_downloadItemSchema);

const _downloadItemsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    DownloadQueueItem: v.optional(v.array(downloadItemSchema))
  })
});

export interface DownloadItems extends v.InferOutput<
  typeof _downloadItemsSchema
> {}

export const downloadItemsSchema = schema<DownloadItems>(_downloadItemsSchema);
