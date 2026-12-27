import * as v from 'valibot';
import {
  MediaContainerSchema,
  MetadataBaseSchema,
  MediaSchema,
  GenreSchema,
} from './common.js';

/**
 * Artist metadata schema
 */
export const ArtistMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  Genre: v.optional(v.array(GenreSchema)),
});

/**
 * Album metadata schema
 */
export const AlbumMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  parentRatingKey: v.optional(v.string()),
  parentKey: v.optional(v.string()),
  parentTitle: v.optional(v.string()),
  parentThumb: v.optional(v.string()),
  studio: v.optional(v.string()),
  year: v.optional(v.number()),
  leafCount: v.optional(v.number()),
  viewedLeafCount: v.optional(v.number()),
  loudnessAnalysisVersion: v.optional(v.string()),
  Genre: v.optional(v.array(GenreSchema)),
});

/**
 * Track metadata schema
 */
export const TrackMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  parentRatingKey: v.optional(v.string()),
  grandparentRatingKey: v.optional(v.string()),
  parentKey: v.optional(v.string()),
  grandparentKey: v.optional(v.string()),
  grandparentTitle: v.optional(v.string()),
  parentTitle: v.optional(v.string()),
  originalTitle: v.optional(v.string()),
  duration: v.optional(v.number()),
  viewCount: v.optional(v.number()),
  lastViewedAt: v.optional(v.number()),
  year: v.optional(v.number()),
  Media: v.optional(v.array(MediaSchema)),
});

/**
 * Artists response schema
 */
export const ArtistsResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(ArtistMetadataSchema)),
  }),
});

/**
 * Albums response schema
 */
export const AlbumsResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(AlbumMetadataSchema)),
  }),
});

/**
 * Tracks response schema
 */
export const TracksResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(TrackMetadataSchema)),
  }),
});

/**
 * Get artists params schema
 */
export const GetArtistsParamsSchema = v.object({
  sectionId: v.string(),
  sort: v.optional(v.string()),
  limit: v.optional(v.number()),
});

/**
 * Get albums params schema
 */
export const GetAlbumsParamsSchema = v.object({
  artistRatingKey: v.optional(v.string()),
  sectionId: v.optional(v.string()),
  year: v.optional(v.number()),
  genre: v.optional(v.string()),
  sort: v.optional(v.string()),
  limit: v.optional(v.number()),
});

/**
 * Get tracks params schema
 */
export const GetTracksParamsSchema = v.object({
  albumRatingKey: v.string(),
});

export type ArtistMetadata = v.InferOutput<typeof ArtistMetadataSchema>;
export type AlbumMetadata = v.InferOutput<typeof AlbumMetadataSchema>;
export type TrackMetadata = v.InferOutput<typeof TrackMetadataSchema>;
export type ArtistsResponse = v.InferOutput<typeof ArtistsResponseSchema>;
export type AlbumsResponse = v.InferOutput<typeof AlbumsResponseSchema>;
export type TracksResponse = v.InferOutput<typeof TracksResponseSchema>;
export type GetArtistsParams = v.InferInput<typeof GetArtistsParamsSchema>;
export type GetAlbumsParams = v.InferInput<typeof GetAlbumsParamsSchema>;
export type GetTracksParams = v.InferInput<typeof GetTracksParamsSchema>;
