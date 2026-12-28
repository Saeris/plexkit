import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

/** The fields of a `MetadataStream`, for something that has more than those. */
export const metadataStreamEntries = {
  id: v.optional(v.number()),
  /** See `StreamType`. */
  streamType: v.optional(v.number()),
  /** Where to read it with `openStream`, if it's a file of its own. */
  key: v.optional(v.string()),
  /** Which one it is within the file, if it's in there. */
  index: v.optional(v.number()),
  codec: v.optional(v.string()),
  title: v.optional(v.string()),
  displayTitle: v.optional(v.string()),
  extendedDisplayTitle: v.optional(v.string()),
  language: v.optional(v.string()),
  /** Three letters, such as `eng`. */
  languageCode: v.optional(v.string()),
  /** As in `en-US`. */
  languageTag: v.optional(v.string()),
  default: v.optional(v.boolean()),
  /** Whether it's the one that whoever's asking has picked. */
  selected: v.optional(v.boolean()),
  forced: v.optional(v.boolean()),
  hearingImpaired: v.optional(v.boolean()),
  bitrate: v.optional(v.number()),
  bitDepth: v.optional(v.number()),
  height: v.optional(v.number()),
  width: v.optional(v.number()),
  frameRate: v.optional(v.number()),
  profile: v.optional(v.string()),
  level: v.optional(v.number()),
  refFrames: v.optional(v.number()),
  chromaLocation: v.optional(v.string()),
  chromaSubsampling: v.optional(v.string()),
  colorPrimaries: v.optional(v.string()),
  colorRange: v.optional(v.string()),
  colorSpace: v.optional(v.string()),
  colorTrc: v.optional(v.string()),
  hasScalingMatrix: v.optional(v.boolean()),
  audioChannelLayout: v.optional(v.string()),
  channels: v.optional(v.number()),
  samplingRate: v.optional(v.number()),
  streamIdentifier: v.optional(v.number()),
  /** Whether the server can fit the times of these subtitles to the video. */
  canAutoSync: v.optional(v.boolean()),
  canNormalizeLoudness: v.optional(v.boolean())
};

const _metadataStreamSchema = v.object(metadataStreamEntries);

export interface MetadataStream extends v.InferOutput<
  typeof _metadataStreamSchema
> {}

/** Sound, picture, subtitles or lyrics, with everything that Plex says about it. `Stream` is the short version, for music. */
export const metadataStreamSchema = schema<MetadataStream>(
  _metadataStreamSchema
);

/** The fields of a `MetadataPart`, for something that has more than those. */
export const metadataPartEntries = {
  id: v.optional(v.number()),
  /** Where to read it with `openPart`. */
  key: v.optional(v.string()),
  /** In bytes. */
  size: v.optional(v.number()),
  /** In milliseconds. */
  duration: v.optional(v.number()),
  container: v.optional(v.string()),
  audioProfile: v.optional(v.string()),
  videoProfile: v.optional(v.string()),
  has64bitOffsets: v.optional(v.boolean()),
  optimizedForStreaming: v.optional(v.boolean()),
  Stream: v.optional(v.array(metadataStreamSchema))
};

const _metadataPartSchema = v.object(metadataPartEntries);

export interface MetadataPart extends v.InferOutput<
  typeof _metadataPartSchema
> {}

/** One file of an item. The path that it has on the server is left out, as in `Part`. */
export const metadataPartSchema = schema<MetadataPart>(_metadataPartSchema);

/** The fields of a `MetadataMedia`, for something that has more than those. */
export const metadataMediaEntries = {
  id: v.optional(v.number()),
  duration: v.optional(v.number()),
  bitrate: v.optional(v.number()),
  width: v.optional(v.number()),
  height: v.optional(v.number()),
  aspectRatio: v.optional(v.number()),
  audioChannels: v.optional(v.number()),
  audioCodec: v.optional(v.string()),
  audioProfile: v.optional(v.string()),
  videoCodec: v.optional(v.string()),
  videoFrameRate: v.optional(v.string()),
  videoProfile: v.optional(v.string()),
  videoResolution: v.optional(v.string()),
  container: v.optional(v.string()),
  has64bitOffsets: v.optional(v.boolean()),
  hasVoiceActivity: v.optional(v.boolean()),
  optimizedForStreaming: v.optional(v.boolean()),
  Part: v.optional(v.array(metadataPartSchema))
};

const _metadataMediaSchema = v.object(metadataMediaEntries);

export interface MetadataMedia extends v.InferOutput<
  typeof _metadataMediaSchema
> {}

/** One version of an item, such as a film in 4K next to the same one in 1080p. */
export const metadataMediaSchema = schema<MetadataMedia>(_metadataMediaSchema);

const _metadataTagSchema = v.object({
  id: v.optional(v.number()),
  /** What it's called. */
  tag: v.optional(v.string()),
  /** What plex.tv calls it, the same on every server. */
  tagKey: v.optional(v.string()),
  tagType: v.optional(v.number()),
  /** What to filter by for more of the same, such as `genre=21`. */
  filter: v.optional(v.string()),
  /** Who an actor plays. */
  role: v.optional(v.string()),
  thumb: v.optional(v.string()),
  context: v.optional(v.string()),
  ratingKey: v.optional(v.string()),
  /** How sure Plex is of it, for one that it added on its own. */
  confidence: v.optional(v.number())
});

export interface MetadataTag extends v.InferOutput<typeof _metadataTagSchema> {}

/** A genre, a country, a person who worked on it, or anything else that items have in common. */
export const metadataTagSchema = schema<MetadataTag>(_metadataTagSchema);

const _metadataImageSchema = v.object({
  /** `background`, `banner`, `clearLogo`, `coverPoster` or `snapshot`. */
  type: v.optional(v.string()),
  url: v.optional(v.string()),
  /** What it shows, for people who can't see it. */
  alt: v.optional(v.string())
});

export interface MetadataImage extends v.InferOutput<
  typeof _metadataImageSchema
> {}

/** A poster, a background or another picture of an item. */
export const metadataImageSchema = schema<MetadataImage>(_metadataImageSchema);

const _guidEntrySchema = v.object({
  /** Such as `imdb://tt0196229`. */
  id: v.optional(v.string())
});

export interface GuidEntry extends v.InferOutput<typeof _guidEntrySchema> {}

/** What another database calls an item. */
export const guidEntrySchema = schema<GuidEntry>(_guidEntrySchema);

const _ratingEntrySchema = v.object({
  /** `critic` or `audience`. */
  type: v.optional(v.string()),
  image: v.optional(v.string()),
  value: v.optional(v.number())
});

export interface RatingEntry extends v.InferOutput<typeof _ratingEntrySchema> {}

export const ratingEntrySchema = schema<RatingEntry>(_ratingEntrySchema);

/** The fields of a `MetadataItem`, for something that has more than those. */
export const metadataItemEntries = {
  /** What to ask for it with. It's text, even though it looks like a number. */
  ratingKey: v.optional(v.string()),
  /** Where to find more about it, or what's in it. */
  key: v.optional(v.string()),
  /** The same on every server, if Plex knows the item. */
  guid: v.optional(v.string()),
  /** `movie`, `show`, `season`, `episode`, `artist`, `album`, `track` and so on. See `MetadataType` for the numbers that a query needs. */
  type: v.optional(v.string()),
  subtype: v.optional(v.string()),
  title: v.optional(v.string()),
  /** What to sort it by, if that isn't the title. */
  titleSort: v.optional(v.string()),
  originalTitle: v.optional(v.string()),
  librarySectionID: v.optional(v.union([v.number(), v.string()])),
  librarySectionTitle: v.optional(v.string()),
  librarySectionKey: v.optional(v.string()),
  year: v.optional(v.number()),
  /** The number of an episode in its season, of a season in its show, or of a song on its disc. */
  index: v.optional(v.number()),
  absoluteIndex: v.optional(v.number()),
  parentIndex: v.optional(v.number()),
  /** As `2005-09-27`, sometimes with a time. */
  originallyAvailableAt: v.optional(v.string()),
  /** In milliseconds. */
  duration: v.optional(v.number()),
  summary: v.optional(v.string()),
  tagline: v.optional(v.string()),
  /** The studio of a film, or the label of an album. */
  studio: v.optional(v.string()),
  contentRating: v.optional(v.string()),
  rating: v.optional(v.number()),
  ratingImage: v.optional(v.string()),
  ratingCount: v.optional(v.number()),
  audienceRating: v.optional(v.number()),
  audienceRatingImage: v.optional(v.string()),
  /** What whoever's asking has rated it, out of 10. */
  userRating: v.optional(v.number()),
  /** How far they've come, in milliseconds. */
  viewOffset: v.optional(v.number()),
  viewCount: v.optional(v.number()),
  /** In seconds, as are the other times. */
  lastViewedAt: v.optional(v.number()),
  addedAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
  /** How many episodes or songs are in it. */
  leafCount: v.optional(v.number()),
  viewedLeafCount: v.optional(v.number()),
  childCount: v.optional(v.number()),
  /** Whether to go straight to the episodes of a show, as its seasons don't matter. */
  skipChildren: v.optional(v.boolean()),
  skipParent: v.optional(v.boolean()),
  chapterSource: v.optional(v.string()),
  /** Where its trailer or music video is. */
  primaryExtraKey: v.optional(v.string()),
  thumb: v.optional(v.string()),
  art: v.optional(v.string()),
  banner: v.optional(v.string()),
  hero: v.optional(v.string()),
  theme: v.optional(v.string()),
  composite: v.optional(v.string()),
  parentRatingKey: v.optional(v.string()),
  parentKey: v.optional(v.string()),
  parentTitle: v.optional(v.string()),
  parentThumb: v.optional(v.string()),
  parentHero: v.optional(v.string()),
  grandparentRatingKey: v.optional(v.string()),
  grandparentKey: v.optional(v.string()),
  grandparentTitle: v.optional(v.string()),
  grandparentThumb: v.optional(v.string()),
  grandparentArt: v.optional(v.string()),
  grandparentHero: v.optional(v.string()),
  grandparentTheme: v.optional(v.string()),
  Media: v.optional(v.array(metadataMediaSchema)),
  Image: v.optional(v.array(metadataImageSchema)),
  Genre: v.optional(v.array(metadataTagSchema)),
  Country: v.optional(v.array(metadataTagSchema)),
  /** What other databases call it. */
  Guid: v.optional(v.array(guidEntrySchema)),
  Rating: v.optional(v.array(ratingEntrySchema)),
  Director: v.optional(v.array(metadataTagSchema)),
  Writer: v.optional(v.array(metadataTagSchema)),
  Role: v.optional(v.array(metadataTagSchema)),
  Autotag: v.optional(v.array(metadataTagSchema))
};

const _metadataItemSchema = v.object(metadataItemEntries);

export interface MetadataItem extends v.InferOutput<
  typeof _metadataItemSchema
> {}

/** Anything in a library: a film, a show, a season, an episode, an artist, an album, a song, a photo, a collection or a playlist. Which fields it has depends on which of those it is, so nearly all of them can be missing. `Track`, `Album` and `Artist` are the short versions, for music. */
export const metadataItemSchema = schema<MetadataItem>(_metadataItemSchema);

const _metadataItemsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(metadataItemSchema))
  })
});

export interface MetadataItems extends v.InferOutput<
  typeof _metadataItemsSchema
> {}

export const metadataItemsSchema = schema<MetadataItems>(_metadataItemsSchema);
