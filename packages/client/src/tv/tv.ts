import { get, put } from '@plexkit/core';
import {
  TVShowsResponseSchema,
  TVSeasonsResponseSchema,
  TVEpisodesResponseSchema,
  GetTVShowsParamsSchema,
  GetTVShowParamsSchema,
  GetTVSeasonsParamsSchema,
  GetTVEpisodesParamsSchema,
  type TVShowsResponse,
  type TVSeasonsResponse,
  type TVEpisodesResponse,
  type GetTVShowsParams,
  type GetTVShowParams,
  type GetTVSeasonsParams,
  type GetTVEpisodesParams,
} from '../schemas/tv.js';

/**
 * TV resource for managing Plex TV shows
 */
export class TV {
  /**
   * Get all TV shows from a library section
   */
  async getShows(params: GetTVShowsParams): Promise<TVShowsResponse> {
    const { sectionId, ...queryParams } = GetTVShowsParamsSchema.parse(params);

    return get(
      `/library/sections/${sectionId}/all`,
      {
        type: 2, // 2 = show type
        ...queryParams,
      },
      TVShowsResponseSchema
    );
  }

  /**
   * Get a specific TV show by rating key
   */
  async getShow(params: GetTVShowParams): Promise<TVShowsResponse> {
    const { ratingKey } = GetTVShowParamsSchema.parse(params);

    return get(
      `/library/metadata/${ratingKey}`,
      undefined,
      TVShowsResponseSchema
    );
  }

  /**
   * Get all seasons for a TV show
   */
  async getSeasons(params: GetTVSeasonsParams): Promise<TVSeasonsResponse> {
    const { showRatingKey } = GetTVSeasonsParamsSchema.parse(params);

    return get(
      `/library/metadata/${showRatingKey}/children`,
      undefined,
      TVSeasonsResponseSchema
    );
  }

  /**
   * Get all episodes for a season
   */
  async getEpisodes(params: GetTVEpisodesParams): Promise<TVEpisodesResponse> {
    const { seasonRatingKey } = GetTVEpisodesParamsSchema.parse(params);

    return get(
      `/library/metadata/${seasonRatingKey}/children`,
      undefined,
      TVEpisodesResponseSchema
    );
  }

  /**
   * Get on deck episodes (continue watching)
   */
  async getOnDeck(sectionId?: string): Promise<TVEpisodesResponse> {
    const path = sectionId
      ? `/library/sections/${sectionId}/onDeck`
      : '/library/onDeck';

    return get(path, undefined, TVEpisodesResponseSchema);
  }

  /**
   * Mark an episode as watched
   */
  async markEpisodeWatched(ratingKey: string): Promise<void> {
    await get(`/:/scrobble`, { key: ratingKey, identifier: 'com.plexapp.plugins.library' });
  }

  /**
   * Mark an episode as unwatched
   */
  async markEpisodeUnwatched(ratingKey: string): Promise<void> {
    await get(`/:/unscrobble`, { key: ratingKey, identifier: 'com.plexapp.plugins.library' });
  }

  /**
   * Mark an entire season as watched
   */
  async markSeasonWatched(seasonRatingKey: string): Promise<void> {
    await get(`/:/scrobble`, { key: seasonRatingKey, identifier: 'com.plexapp.plugins.library' });
  }

  /**
   * Mark an entire show as watched
   */
  async markShowWatched(showRatingKey: string): Promise<void> {
    await get(`/:/scrobble`, { key: showRatingKey, identifier: 'com.plexapp.plugins.library' });
  }
}
