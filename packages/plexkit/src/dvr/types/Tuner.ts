import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _channelMappingSchema = v.object({
  channelKey: v.optional(v.string()),
  deviceIdentifier: v.optional(v.string()),
  lineupIdentifier: v.optional(v.string()),
  enabled: v.optional(v.union([v.string(), v.boolean()])),
  favorite: v.optional(v.boolean())
});

export interface ChannelMapping extends v.InferOutput<
  typeof _channelMappingSchema
> {}

/** Which channel of a lineup a tuner's channel is. */
export const channelMappingSchema = schema<ChannelMapping>(
  _channelMappingSchema
);

const _channelMappingsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    ChannelMapping: v.optional(v.array(channelMappingSchema))
  })
});

export interface ChannelMappings extends v.InferOutput<
  typeof _channelMappingsSchema
> {}

export const channelMappingsSchema = schema<ChannelMappings>(
  _channelMappingsSchema
);

const _tunerSchema = v.object({
  /** What to ask for it with. */
  key: v.optional(v.string()),
  uuid: v.optional(v.string()),
  uri: v.optional(v.string()),
  make: v.optional(v.string()),
  model: v.optional(v.string()),
  modelNumber: v.optional(v.string()),
  protocol: v.optional(v.string()),
  sources: v.optional(v.string()),
  state: v.optional(v.string()),
  status: v.optional(v.string()),
  /** How many channels it can receive at once. It's a number, sent as text. */
  tuners: v.optional(v.string()),
  lastSeenAt: v.optional(v.union([v.number(), v.string()])),
  ChannelMapping: v.optional(v.array(channelMappingSchema))
});

export interface Tuner extends v.InferOutput<typeof _tunerSchema> {}

/** A device that receives TV. Plex calls it a device. */
export const tunerSchema = schema<Tuner>(_tunerSchema);

const _tunersSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Device: v.optional(v.array(tunerSchema)),
    /** Plex's docs describe `Device`, and have this in their examples. */
    Devices: v.optional(v.array(tunerSchema)),
    /** If it's there and isn't `0`, something went wrong. */
    status: v.optional(v.number()),
    /** What went wrong. */
    message: v.optional(v.string())
  })
});

export interface Tuners extends v.InferOutput<typeof _tunersSchema> {}

export const tunersSchema = schema<Tuners>(_tunersSchema);

const _tunerResultSchema = v.object({
  MediaContainer: v.object({
    /** If it's there and isn't `0`, something went wrong. */
    status: v.optional(v.number()),
    /** What went wrong. */
    message: v.optional(v.string())
  })
});

export interface TunerResult extends v.InferOutput<typeof _tunerResultSchema> {}

/** Whether something that was done to a tuner worked. */
export const tunerResultSchema = schema<TunerResult>(_tunerResultSchema);

const _tunerChannelSchema = v.object({
  key: v.optional(v.string()),
  identifier: v.optional(v.string()),
  name: v.optional(v.string()),
  /** Whether it's encrypted, so that it might not play. */
  drm: v.optional(v.boolean()),
  hd: v.optional(v.boolean()),
  favorite: v.optional(v.boolean()),
  signalStrength: v.optional(v.number()),
  signalQuality: v.optional(v.number())
});

export interface TunerChannel extends v.InferOutput<
  typeof _tunerChannelSchema
> {}

/** A channel that a tuner can receive. */
export const tunerChannelSchema = schema<TunerChannel>(_tunerChannelSchema);

const _tunerChannelsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    DeviceChannel: v.optional(v.array(tunerChannelSchema))
  })
});

export interface TunerChannels extends v.InferOutput<
  typeof _tunerChannelsSchema
> {}

export const tunerChannelsSchema = schema<TunerChannels>(_tunerChannelsSchema);

const _grabberSchema = v.object({
  title: v.optional(v.string()),
  identifier: v.optional(v.string()),
  protocol: v.optional(v.string())
});

export interface Grabber extends v.InferOutput<typeof _grabberSchema> {}

/** Something in the server that can talk to tuners. */
export const grabberSchema = schema<Grabber>(_grabberSchema);

const _grabbersSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MediaGrabber: v.optional(v.array(grabberSchema))
  })
});

export interface Grabbers extends v.InferOutput<typeof _grabbersSchema> {}

export const grabbersSchema = schema<Grabbers>(_grabbersSchema);
