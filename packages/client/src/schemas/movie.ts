import * as v from "valibot";
import {
  MediaContainerSchema,
  MetadataBaseSchema,
  MediaSchema,
  GenreSchema,
  DirectorSchema,
  WriterSchema,
  RoleSchema,
  RatingSchema,
} from "./common.js";

/**
 * Movies response schema
 */
export const MoviesResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(MovieMetadataSchema)),
  }),
});

/**
 * Single movie response schema
 */
export const MovieResponseSchema = v.object({
  MediaContainer: v.object({
    ...MediaContainerSchema.entries,
    Metadata: v.optional(v.array(MovieMetadataSchema)),
  }),
});

/**
 * Get movies params schema
 */
export const GetMoviesParamsSchema = v.object({
  sectionId: v.string(),
  unwatched: v.optional(v.boolean()),
  year: v.optional(v.number()),
  genre: v.optional(v.string()),
  sort: v.optional(v.string()),
  limit: v.optional(v.number()),
});

/**
 * Get movie by ID params schema
 */
export const GetMovieParamsSchema = v.object({
  ratingKey: v.string(),
});

/**
 * Update movie params schema
 */
export const UpdateMovieParamsSchema = v.object({
  ratingKey: v.string(),
  title: v.optional(v.string()),
  summary: v.optional(v.string()),
  rating: v.optional(v.number()),
});
export type MoviesResponse = v.InferOutput<typeof MoviesResponseSchema>;
export type MovieResponse = v.InferOutput<typeof MovieResponseSchema>;
export type GetMoviesParams = v.InferInput<typeof GetMoviesParamsSchema>;
export type GetMovieParams = v.InferInput<typeof GetMovieParamsSchema>;
export type UpdateMovieParams = v.InferInput<typeof UpdateMovieParamsSchema>;
