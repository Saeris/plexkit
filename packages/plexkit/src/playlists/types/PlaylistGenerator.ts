import * as v from "valibot";
import { metadataItemEntries } from "../../metadata/types/MetadataItem.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _playlistGeneratorSchema = v.object({
  id: v.optional(v.number()),
  playlistID: v.optional(v.number()),
  uri: v.optional(v.string()),
  /** `-1` for a smart playlist, and `42` for optimized versions. */
  type: v.optional(v.number()),
  createdAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
  changedAt: v.optional(v.number())
});

export interface PlaylistGenerator extends v.InferOutput<
  typeof _playlistGeneratorSchema
> {}

/** Where the items of a playlist come from. */
export const playlistGeneratorSchema = schema<PlaylistGenerator>(
  _playlistGeneratorSchema
);

const _playlistGeneratorsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    PlayQueueGenerator: v.optional(v.array(playlistGeneratorSchema))
  })
});

export interface PlaylistGenerators extends v.InferOutput<
  typeof _playlistGeneratorsSchema
> {}

export const playlistGeneratorsSchema = schema<PlaylistGenerators>(
  _playlistGeneratorsSchema
);

const _generatorStatusSchema = v.object({
  itemsCount: v.optional(v.number()),
  itemsCompleteCount: v.optional(v.number()),
  itemsSuccessfulCount: v.optional(v.number()),
  totalSize: v.optional(v.number()),
  /** `pending`, `complete` or `failed`. */
  state: v.optional(v.string())
});

export interface GeneratorStatus extends v.InferOutput<
  typeof _generatorStatusSchema
> {}

export const generatorStatusSchema = schema<GeneratorStatus>(
  _generatorStatusSchema
);

const _generatorPolicySchema = v.object({
  /** `all` or `count`. */
  scope: v.optional(v.string()),
  /** How many, for `count`. */
  value: v.optional(v.number()),
  unwatched: v.optional(v.boolean())
});

export interface GeneratorPolicy extends v.InferOutput<
  typeof _generatorPolicySchema
> {}

export const generatorPolicySchema = schema<GeneratorPolicy>(
  _generatorPolicySchema
);

const _generatorLocationSchema = v.object({
  uri: v.optional(v.string()),
  librarySectionID: v.optional(v.number())
});

export interface GeneratorLocation extends v.InferOutput<
  typeof _generatorLocationSchema
> {}

export const generatorLocationSchema = schema<GeneratorLocation>(
  _generatorLocationSchema
);

const _generatorDeviceSchema = v.object({
  profile: v.optional(v.string())
});

export interface GeneratorDevice extends v.InferOutput<
  typeof _generatorDeviceSchema
> {}

export const generatorDeviceSchema = schema<GeneratorDevice>(
  _generatorDeviceSchema
);

const _generatorMediaSettingsSchema = v.object({
  advancedSubtitles: v.optional(v.string()),
  audioBoost: v.optional(v.number()),
  audioChannelCount: v.optional(v.number()),
  autoAdjustQuality: v.optional(v.boolean()),
  autoAdjustSubtitle: v.optional(v.boolean()),
  boostDialog: v.optional(v.boolean()),
  directPlay: v.optional(v.boolean()),
  directStream: v.optional(v.boolean()),
  directStreamAudio: v.optional(v.boolean()),
  disableResolutionRotation: v.optional(v.boolean()),
  maxVideoBitrate: v.optional(v.number()),
  musicBitrate: v.optional(v.number()),
  normalizeLoudness: v.optional(v.boolean()),
  peakBitrate: v.optional(v.number()),
  photoQuality: v.optional(v.number()),
  photoResolution: v.optional(v.string()),
  secondsPerSegment: v.optional(v.number()),
  subtitles: v.optional(v.string()),
  subtitleSize: v.optional(v.number()),
  videoBitrate: v.optional(v.number()),
  videoQuality: v.optional(v.number()),
  videoResolution: v.optional(v.string())
});

export interface GeneratorMediaSettings extends v.InferOutput<
  typeof _generatorMediaSettingsSchema
> {}

export const generatorMediaSettingsSchema = schema<GeneratorMediaSettings>(
  _generatorMediaSettingsSchema
);

const _optimizedVersionSchema = v.object({
  id: v.optional(v.number()),
  type: v.optional(v.number()),
  title: v.optional(v.string()),
  target: v.optional(v.string()),
  targetTagID: v.optional(v.number()),
  composite: v.optional(v.string()),
  Status: v.optional(generatorStatusSchema),
  MediaSettings: v.optional(generatorMediaSettingsSchema),
  Policy: v.optional(generatorPolicySchema),
  Location: v.optional(generatorLocationSchema),
  Device: v.optional(generatorDeviceSchema)
});

export interface OptimizedVersion extends v.InferOutput<
  typeof _optimizedVersionSchema
> {}

/** Something that the server converts ahead of time, for a device that couldn't play it otherwise. */
export const optimizedVersionSchema = schema<OptimizedVersion>(
  _optimizedVersionSchema
);

const _optimizedVersionsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Item: v.optional(v.array(optimizedVersionSchema))
  })
});

export interface OptimizedVersions extends v.InferOutput<
  typeof _optimizedVersionsSchema
> {}

export const optimizedVersionsSchema = schema<OptimizedVersions>(
  _optimizedVersionsSchema
);

const _generatorItemSchema = v.object({
  ...metadataItemEntries,
  /** `processed`, `completed`, `tombstoned`, `disabled`, `error` or `pending`. */
  processingState: v.optional(v.string()),
  /** What went wrong, or `good`. */
  processingStateContext: v.optional(v.string())
});

export interface GeneratorItem extends v.InferOutput<
  typeof _generatorItemSchema
> {}

export const generatorItemSchema = schema<GeneratorItem>(_generatorItemSchema);

const _generatorItemsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    /** Plex's docs have a single item here, where every other answer has a list. No real answer was looked at, so either can come. */
    Metadata: v.optional(
      v.union([v.array(generatorItemSchema), generatorItemSchema])
    )
  })
});

export interface GeneratorItems extends v.InferOutput<
  typeof _generatorItemsSchema
> {}

export const generatorItemsSchema = schema<GeneratorItems>(
  _generatorItemsSchema
);
