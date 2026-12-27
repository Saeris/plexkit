import { get } from '@plexkit/core';
import {
  ArtistsResponseSchema,
  AlbumsResponseSchema,
  TracksResponseSchema,
  GetArtistsParamsSchema,
  GetAlbumsParamsSchema,
  GetTracksParamsSchema,
  type ArtistsResponse,
  type AlbumsResponse,
  type TracksResponse,
  type GetArtistsParams,
  type GetAlbumsParams,
  type GetTracksParams,
} from '../schemas/music.js';

/**
 * Music resource for managing Plex music libraries
 */
export class Music {
  /**
   * Get all artists from a music library section
   */
  async getArtists(params: GetArtistsParams): Promise<ArtistsResponse> {
    const { sectionId, ...queryParams } = GetArtistsParamsSchema.parse(params);

    return get(
      `/library/sections/${sectionId}/all`,
      {
        type: 8, // 8 = artist type
        ...queryParams,
      },
      ArtistsResponseSchema
    );
  }

  /**
   * Get a specific artist by rating key
   */
  async getArtist(ratingKey: string): Promise<ArtistsResponse> {
    return get(
      `/library/metadata/${ratingKey}`,
      undefined,
      ArtistsResponseSchema
    );
  }

  /**
   * Get albums for an artist or from a section
   */
  async getAlbums(params: GetAlbumsParams): Promise<AlbumsResponse> {
    const validatedParams = GetAlbumsParamsSchema.parse(params);

    if (validatedParams.artistRatingKey) {
      // Get albums for a specific artist
      return get(
        `/library/metadata/${validatedParams.artistRatingKey}/children`,
        undefined,
        AlbumsResponseSchema
      );
    } else if (validatedParams.sectionId) {
      // Get all albums from a section
      const { sectionId, ...queryParams } = validatedParams;
      return get(
        `/library/sections/${sectionId}/all`,
        {
          type: 9, // 9 = album type
          ...queryParams,
        },
        AlbumsResponseSchema
      );
    } else {
      throw new Error('Either artistRatingKey or sectionId must be provided');
    }
  }

  /**
   * Get a specific album by rating key
   */
  async getAlbum(ratingKey: string): Promise<AlbumsResponse> {
    return get(
      `/library/metadata/${ratingKey}`,
      undefined,
      AlbumsResponseSchema
    );
  }

  /**
   * Get tracks for an album
   */
  async getTracks(params: GetTracksParams): Promise<TracksResponse> {
    const { albumRatingKey } = GetTracksParamsSchema.parse(params);

    return get(
      `/library/metadata/${albumRatingKey}/children`,
      undefined,
      TracksResponseSchema
    );
  }

  /**
   * Get a specific track by rating key
   */
  async getTrack(ratingKey: string): Promise<TracksResponse> {
    return get(
      `/library/metadata/${ratingKey}`,
      undefined,
      TracksResponseSchema
    );
  }

  /**
   * Mark a track as played
   */
  async markTrackPlayed(ratingKey: string): Promise<void> {
    await get(`/:/scrobble`, { key: ratingKey, identifier: 'com.plexapp.plugins.library' });
  }

  /**
   * Rate an album or track
   */
  async rate(ratingKey: string, rating: number): Promise<void> {
    if (rating < 0 || rating > 10) {
      throw new Error('Rating must be between 0 and 10');
    }

    await get(`/library/metadata/${ratingKey}/rate`, { rating });
  }
}
