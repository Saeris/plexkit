import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _channelSchema = v.object({
  identifier: v.optional(v.string()),
  id: v.optional(v.string()),
  key: v.optional(v.string()),
  /** What to ask `getGuide` with. */
  gridKey: v.optional(v.string()),
  vcn: v.optional(v.string()),
  channelVcn: v.optional(v.string()),
  title: v.optional(v.string()),
  callSign: v.optional(v.string()),
  language: v.optional(v.string()),
  hd: v.optional(v.boolean()),
  isHd: v.optional(v.boolean()),
  thumb: v.optional(v.string())
});

export interface Channel extends v.InferOutput<typeof _channelSchema> {}

/** A TV channel. */
export const channelSchema = schema<Channel>(_channelSchema);

const _channelsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Channel: v.optional(v.array(channelSchema))
  })
});

export interface Channels extends v.InferOutput<typeof _channelsSchema> {}

export const channelsSchema = schema<Channels>(_channelsSchema);

const _lineupSchema = v.object({
  /** What it's called in other requests. */
  uuid: v.optional(v.string()),
  type: v.optional(v.string()),
  title: v.optional(v.string()),
  /** `-1` if there's no telling, `0` for an antenna, `1` for cable, `2` for satellite, `3` for IPTV and `4` for a virtual one. */
  lineupType: v.optional(v.number()),
  location: v.optional(v.string()),
  /** Only from `getChannelsOfLineups`. */
  Channel: v.optional(v.array(channelSchema))
});

export interface Lineup extends v.InferOutput<typeof _lineupSchema> {}

/** The channels that a provider has in some place. */
export const lineupSchema = schema<Lineup>(_lineupSchema);

const _lineupsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Lineup: v.optional(v.array(lineupSchema)),
    uuid: v.optional(v.string())
  })
});

export interface Lineups extends v.InferOutput<typeof _lineupsSchema> {}

export const lineupsSchema = schema<Lineups>(_lineupsSchema);
