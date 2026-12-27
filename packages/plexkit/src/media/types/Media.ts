import * as v from "valibot";
import { schema } from "../../validations/schema.js";

/** What a stream of a file is, by the number that Plex has for it. */
export const StreamType = {
  video: 1,
  audio: 2,
  subtitles: 3,
  lyrics: 4
} as const;

const _streamSchema = v.object({
  id: v.optional(v.number()),
  /** See {@link StreamType}. */
  streamType: v.number(),
  /** Where to read it with `openStream`, if it's a file of its own. */
  key: v.optional(v.string()),
  codec: v.optional(v.string()),
  format: v.optional(v.string()),
  displayTitle: v.optional(v.string()),
  languageCode: v.optional(v.string()),
  /** Whether lyrics have the time of each line. A server says so in either way. */
  timed: v.optional(v.union([v.boolean(), v.string(), v.number()]))
});

export interface Stream extends v.InferOutput<typeof _streamSchema> {}

/** Sound, picture, subtitles or lyrics. */
export const streamSchema = schema<Stream>(_streamSchema);

const _partSchema = v.object({
  id: v.optional(v.number()),
  /** Where to read it with `openPart`. */
  key: v.string(),
  /** In bytes, as of when the server last looked. Files that were tagged since have another size. */
  size: v.optional(v.number()),
  duration: v.optional(v.number()),
  container: v.optional(v.string()),
  /** Whether the file is still there, only for a single item that's asked for with `checkFiles`. A server lists files that are gone until its trash is emptied. */
  exists: v.optional(v.union([v.boolean(), v.number()])),
  accessible: v.optional(v.union([v.boolean(), v.number()])),
  Stream: v.optional(v.array(streamSchema))
});

export interface Part extends v.InferOutput<typeof _partSchema> {}

/** A file. The path that it has on the server is left out, as nobody but its owner should have to know. */
export const partSchema = schema<Part>(_partSchema);

const _mediaSchema = v.object({
  id: v.optional(v.number()),
  duration: v.optional(v.number()),
  bitrate: v.optional(v.number()),
  audioChannels: v.optional(v.number()),
  audioCodec: v.optional(v.string()),
  container: v.optional(v.string()),
  Part: v.optional(v.array(partSchema))
});

export interface Media extends v.InferOutput<typeof _mediaSchema> {}

/** One version of an item, such as a FLAC next to an MP3 of the same song. */
export const mediaSchema = schema<Media>(_mediaSchema);
