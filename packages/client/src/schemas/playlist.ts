import * as v from 'valibot';
import { MediaContainerSchema, MetadataBaseSchema } from './common.js';

/**
 * Playlist metadata schema
 */
export const PlaylistMetadataSchema = v.object({
  ...MetadataBaseSchema.entries,
  playlistType: v.optional(v.string()),
  smart: v.optional(v.boolean()),
  duration: v.optional(v.number()),
  leafCount: v.optional(v.number()),
  composite: v.optional(v.string()),
});

/**
 * Playlists response schema
 */
export const PlaylistsResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(PlaylistMetadataSchema)),
  }),
});

/**
 * Single playlist response schema
 */
export const PlaylistResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(PlaylistMetadataSchema)),
  }),
});

/**
 * Get playlists params schema
 */
export const GetPlaylistsParamsSchema = v.object({
  playlistType: v.optional(v.union([
    v.literal('audio'),
    v.literal('video'),
    v.literal('photo'),
  ])),
});

/**
 * Get playlist params schema
 */
export const GetPlaylistParamsSchema = v.object({
  ratingKey: v.string(),
});

/**
 * Create playlist input schema
 */
export const CreatePlaylistInputSchema = v.object({
  title: v.string(),
  type: v.union([
    v.literal('audio'),
    v.literal('video'),
    v.literal('photo'),
  ]),
  smart: v.optional(v.boolean()),
  uri: v.optional(v.string()),
});

/**
 * Update playlist input schema
 */
export const UpdatePlaylistInputSchema = v.object({
  ratingKey: v.string(),
  title: v.optional(v.string()),
  summary: v.optional(v.string()),
});

/**
 * Add to playlist input schema
 */
export const AddToPlaylistInputSchema = v.object({
  playlistRatingKey: v.string(),
  uri: v.string(),
});

/**
 * Delete playlist params schema
 */
export const DeletePlaylistParamsSchema = v.object({
  ratingKey: v.string(),
});

export type PlaylistMetadata = v.InferOutput<typeof PlaylistMetadataSchema>;
export type PlaylistsResponse = v.InferOutput<typeof PlaylistsResponseSchema>;
export type PlaylistResponse = v.InferOutput<typeof PlaylistResponseSchema>;
export type GetPlaylistsParams = v.InferInput<typeof GetPlaylistsParamsSchema>;
export type GetPlaylistParams = v.InferInput<typeof GetPlaylistParamsSchema>;
export type CreatePlaylistInput = v.InferInput<typeof CreatePlaylistInputSchema>;
export type UpdatePlaylistInput = v.InferInput<typeof UpdatePlaylistInputSchema>;
export type AddToPlaylistInput = v.InferInput<typeof AddToPlaylistInputSchema>;
export type DeletePlaylistParams = v.InferInput<typeof DeletePlaylistParamsSchema>;
