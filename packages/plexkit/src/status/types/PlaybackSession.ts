import * as v from "valibot";
import { metadataItemEntries } from "../../metadata/types/MetadataItem.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _sessionUserSchema = v.object({
  id: v.optional(v.string()),
  title: v.optional(v.string()),
  thumb: v.optional(v.string())
});

export interface SessionUser extends v.InferOutput<typeof _sessionUserSchema> {}

export const sessionUserSchema = schema<SessionUser>(_sessionUserSchema);

const _sessionPlayerSchema = v.object({
  title: v.optional(v.string()),
  machineIdentifier: v.optional(v.string()),
  product: v.optional(v.string()),
  version: v.optional(v.string()),
  platform: v.optional(v.string()),
  platformVersion: v.optional(v.string()),
  model: v.optional(v.string()),
  vendor: v.optional(v.string()),
  state: v.optional(v.string()),
  address: v.optional(v.string()),
  remotePublicAddress: v.optional(v.string()),
  local: v.optional(v.boolean()),
  relayed: v.optional(v.boolean()),
  secure: v.optional(v.boolean()),
  userID: v.optional(v.number())
});

export interface SessionPlayer extends v.InferOutput<
  typeof _sessionPlayerSchema
> {}

/** What someone is playing it on. */
export const sessionPlayerSchema = schema<SessionPlayer>(_sessionPlayerSchema);

const _sessionInfoSchema = v.object({
  /** What to stop it with. */
  id: v.optional(v.string()),
  /** In kbps. */
  bandwidth: v.optional(v.number()),
  /** `lan` or `wan`. */
  location: v.optional(v.string())
});

export interface SessionInfo extends v.InferOutput<typeof _sessionInfoSchema> {}

export const sessionInfoSchema = schema<SessionInfo>(_sessionInfoSchema);

const _playbackSessionSchema = v.object({
  ...metadataItemEntries,
  User: v.optional(sessionUserSchema),
  Player: v.optional(sessionPlayerSchema),
  Session: v.optional(sessionInfoSchema)
});

export interface PlaybackSession extends v.InferOutput<
  typeof _playbackSessionSchema
> {}

/** Something that someone is playing right now. */
export const playbackSessionSchema = schema<PlaybackSession>(
  _playbackSessionSchema
);

const _playbackSessionsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(playbackSessionSchema))
  })
});

export interface PlaybackSessions extends v.InferOutput<
  typeof _playbackSessionsSchema
> {}

export const playbackSessionsSchema = schema<PlaybackSessions>(
  _playbackSessionsSchema
);
