import { get, put } from '@plexkit/core';
import {
  MoviesResponseSchema,
  MovieResponseSchema,
  GetMoviesParamsSchema,
  GetMovieParamsSchema,
  UpdateMovieParamsSchema,
  type MoviesResponse,
  type MovieResponse,
  type GetMoviesParams,
  type GetMovieParams,
  type UpdateMovieParams,
} from '../schemas/movie.js';

/**
 * Movie resource for managing Plex movies
 */
export class Movie {
  /**
   * Get all movies from a library section
   */
  async getAll(params: GetMoviesParams): Promise<MoviesResponse> {
    const { sectionId, ...queryParams } = GetMoviesParamsSchema.parse(params);

    return get(
      `/library/sections/${sectionId}/all`,
      {
        type: 1, // 1 = movie type
        ...queryParams,
      },
      MoviesResponseSchema
    );
  }

  /**
   * Get recently added movies
   */
  async getRecentlyAdded(sectionId: string, limit?: number): Promise<MoviesResponse> {
    return get(
      `/library/sections/${sectionId}/recentlyAdded`,
      { limit },
      MoviesResponseSchema
    );
  }

  /**
   * Get a specific movie by rating key
   */
  async get(params: GetMovieParams): Promise<MovieResponse> {
    const { ratingKey } = GetMovieParamsSchema.parse(params);

    return get(
      `/library/metadata/${ratingKey}`,
      undefined,
      MovieResponseSchema
    );
  }

  /**
   * Update movie metadata
   */
  async update(params: UpdateMovieParams): Promise<void> {
    const { ratingKey, ...updateData } = UpdateMovieParamsSchema.parse(params);

    await put(
      `/library/metadata/${ratingKey}`,
      updateData
    );
  }

  /**
   * Mark a movie as watched
   */
  async markWatched(ratingKey: string): Promise<void> {
    await get(`/:/scrobble`, { key: ratingKey, identifier: 'com.plexapp.plugins.library' });
  }

  /**
   * Mark a movie as unwatched
   */
  async markUnwatched(ratingKey: string): Promise<void> {
    await get(`/:/unscrobble`, { key: ratingKey, identifier: 'com.plexapp.plugins.library' });
  }

  /**
   * Rate a movie
   */
  async rate(ratingKey: string, rating: number): Promise<void> {
    if (rating < 0 || rating > 10) {
      throw new Error('Rating must be between 0 and 10');
    }

    await put(`/library/metadata/${ratingKey}`, { rating });
  }
}
