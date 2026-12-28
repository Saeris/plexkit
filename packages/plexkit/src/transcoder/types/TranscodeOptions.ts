import * as v from "valibot";

const count = v.pipe(v.number(), v.integer());

/** What's converted: a video, a song, or only the subtitles. */
export const transcodeTypeSchema = v.picklist([
  `video`,
  `music`,
  `audio`,
  `subtitles`
]);

export type TranscodeType = v.InferOutput<typeof transcodeTypeSchema>;

/** What a player can play and how it wants it, for something that the server may have to convert. */
export const transcodeEntries = {
  /** The `key` of the item. */
  path: v.exactOptional(v.string()),
  /** Which version of the item, counting from 0. The server picks one if it's `-1` or not given. */
  mediaIndex: v.exactOptional(count),
  /** Which file of that version, counting from 0. The server joins them if it's `-1` or not given. */
  partIndex: v.exactOptional(count),
  /** Where to begin, in seconds. */
  offset: v.exactOptional(v.number()),
  protocol: v.exactOptional(v.picklist([`http`, `hls`, `dash`])),
  /** Whether the player can take the file as it is. */
  directPlay: v.exactOptional(v.boolean()),
  /** Whether the player can take the picture as it is, in another container. */
  directStream: v.exactOptional(v.boolean()),
  /** The same for the sound. */
  directStreamAudio: v.exactOptional(v.boolean()),
  /** Whether the app has worked out for itself that it can play the file as it is. Only matters with `directPlay`, `mediaIndex` and `partIndex`. */
  hasMDE: v.exactOptional(v.boolean()),
  /** Where the player is, which says something about how fast its connection is. */
  location: v.exactOptional(v.picklist([`lan`, `wan`, `cellular`])),
  /** How much the player loads ahead, in KB. */
  mediaBufferSize: v.exactOptional(count),
  /** Whether the quality can change along the way. */
  autoAdjustQuality: v.exactOptional(v.boolean()),
  /** In kbps, as are the other bitrates. */
  videoBitrate: v.exactOptional(count),
  /** From 0 to 99. */
  videoQuality: v.exactOptional(count),
  /** Such as `1920x1080`. */
  videoResolution: v.exactOptional(v.string()),
  photoResolution: v.exactOptional(v.string()),
  /** The most that it can be with `autoAdjustQuality`. */
  peakBitrate: v.exactOptional(count),
  musicBitrate: v.exactOptional(count),
  /** From 1 to 8. */
  audioChannelCount: v.exactOptional(count),
  /** How loud it should be, in percent. */
  audioBoost: v.exactOptional(count),
  /** Whether to make everything about as loud. */
  normalizeLoudness: v.exactOptional(v.boolean()),
  /** Whether to make what people say louder. */
  boostDialog: v.exactOptional(v.boolean()),
  /** `burn` puts them in the picture, `sidecar` in a file of their own, `embedded` in the same file and `segmented` in pieces. */
  subtitles: v.exactOptional(
    v.picklist([
      `auto`,
      `burn`,
      `none`,
      `sidecar`,
      `embedded`,
      `segmented`,
      `unknown`
    ])
  ),
  /** What to do with subtitles that have a look of their own, which not every player can show. `text` leaves out some of that. */
  advancedSubtitles: v.exactOptional(v.picklist([`burn`, `text`, `unknown`])),
  /** In percent, for those that are put in the picture. */
  subtitleSize: v.exactOptional(count),
  /** Whether to fit the times of the subtitles to when people speak. */
  autoAdjustSubtitle: v.exactOptional(v.boolean()),
  /** How long each piece is. */
  secondsPerSegment: v.exactOptional(count),
  /** Whether to leave the resolution alone for a video that's upright. */
  disableResolutionRotation: v.exactOptional(v.boolean())
};

/** What else the server wants to know about a player. It gets these as headers, along with what the session knows about the client. */
export const playerEntries = {
  /** One of the player profiles that the server has. Plex says to only use it for `Generic`. */
  clientProfileName: v.exactOptional(v.string()),
  /** What the player can do beyond its profile. See [Profile Augmentations](https://developer.plex.tv/pms/#section/API-Info/Profile-Augmentations). */
  clientProfileExtra: v.exactOptional(v.string()),
  /** Which player it is, if an app can have more than one at a time. */
  sessionIdentifier: v.exactOptional(v.string()),
  /** The model of the device. */
  model: v.exactOptional(v.string()),
  platformVersion: v.exactOptional(v.string())
};

const playerSchema = v.object(playerEntries);

export const toPlayerHeaders = ({
  clientProfileName,
  clientProfileExtra,
  sessionIdentifier,
  model,
  platformVersion
}: v.InferOutput<typeof playerSchema>): Record<string, string> => {
  const known = {
    "X-Plex-Client-Profile-Name": clientProfileName,
    "X-Plex-Client-Profile-Extra": clientProfileExtra,
    "X-Plex-Session-Identifier": sessionIdentifier,
    "X-Plex-Model": model,
    "X-Plex-Platform-Version": platformVersion
  };
  const headers: Record<string, string> = {};
  for (const [name, value] of Object.entries(known)) {
    if (value !== undefined) headers[name] = value;
  }
  return headers;
};
