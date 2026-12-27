import * as v from "valibot";
import { MediaContainerSchema } from "./common.js";

/**
 * TV shows response schema
 */
export const TVShowsResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(TVShowMetadataSchema)),
  }),
});

/**
 * TV seasons response schema
 */
export const TVSeasonsResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(TVSeasonMetadataSchema)),
  }),
});

/**
 * TV episodes response schema
 */
export const TVEpisodesResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(TVEpisodeMetadataSchema)),
  }),
});

/**
 * Get TV shows params schema
 */
export const GetTVShowsParamsSchema = v.object({
  sectionId: v.string(),
  unwatched: v.optional(v.boolean()),
  sort: v.optional(v.string()),
  limit: v.optional(v.number()),
});

/**
 * Get TV show params schema
 */
export const GetTVShowParamsSchema = v.object({
  ratingKey: v.string(),
});

/**
 * Get TV seasons params schema
 */
export const GetTVSeasonsParamsSchema = v.object({
  showRatingKey: v.string(),
});

/**
 * Get TV episodes params schema
 */
export const GetTVEpisodesParamsSchema = v.object({
  seasonRatingKey: v.string(),
});
export type TVShowsResponse = v.InferOutput<typeof TVShowsResponseSchema>;
export type TVSeasonsResponse = v.InferOutput<typeof TVSeasonsResponseSchema>;
export type TVEpisodesResponse = v.InferOutput<typeof TVEpisodesResponseSchema>;
export type GetTVShowsParams = v.InferInput<typeof GetTVShowsParamsSchema>;
export type GetTVShowParams = v.InferInput<typeof GetTVShowParamsSchema>;
export type GetTVSeasonsParams = v.InferInput<typeof GetTVSeasonsParamsSchema>;
export type GetTVEpisodesParams = v.InferInput<typeof GetTVEpisodesParamsSchema>;
