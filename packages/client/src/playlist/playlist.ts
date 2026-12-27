import { get, post, put, del } from '@plexkit/core';
import {
  PlaylistsResponseSchema,
  PlaylistResponseSchema,
  GetPlaylistsParamsSchema,
  GetPlaylistParamsSchema,
  CreatePlaylistInputSchema,
  UpdatePlaylistInputSchema,
  AddToPlaylistInputSchema,
  DeletePlaylistParamsSchema,
  type PlaylistsResponse,
  type PlaylistResponse,
  type GetPlaylistsParams,
  type GetPlaylistParams,
  type CreatePlaylistInput,
  type UpdatePlaylistInput,
  type AddToPlaylistInput,
  type DeletePlaylistParams,
} from '../schemas/playlist.js';

/**
 * Playlist resource for managing Plex playlists
 */
export class Playlist {
  /**
   * Get all playlists
   */
  async getAll(params?: GetPlaylistsParams): Promise<PlaylistsResponse> {
    const queryParams = params
      ? GetPlaylistsParamsSchema.parse(params)
      : undefined;

    return get('/playlists', queryParams, PlaylistsResponseSchema);
  }

  /**
   * Get a specific playlist by rating key
   */
  async get(params: GetPlaylistParams): Promise<PlaylistResponse> {
    const { ratingKey } = GetPlaylistParamsSchema.parse(params);

    return get(
      `/playlists/${ratingKey}`,
      undefined,
      PlaylistResponseSchema
    );
  }

  /**
   * Create a new playlist
   */
  async create(input: CreatePlaylistInput): Promise<PlaylistResponse> {
    const validatedInput = CreatePlaylistInputSchema.parse(input);

    return post(
      '/playlists',
      validatedInput,
      CreatePlaylistInputSchema,
      PlaylistResponseSchema
    );
  }

  /**
   * Update a playlist
   */
  async update(input: UpdatePlaylistInput): Promise<void> {
    const { ratingKey, ...updateData } = UpdatePlaylistInputSchema.parse(input);

    await put(`/playlists/${ratingKey}`, updateData);
  }

  /**
   * Delete a playlist
   */
  async delete(params: DeletePlaylistParams): Promise<void> {
    const { ratingKey } = DeletePlaylistParamsSchema.parse(params);

    await del(`/playlists/${ratingKey}`);
  }

  /**
   * Add items to a playlist
   */
  async addItems(input: AddToPlaylistInput): Promise<void> {
    const { playlistRatingKey, uri } = AddToPlaylistInputSchema.parse(input);

    await put(`/playlists/${playlistRatingKey}/items`, { uri });
  }

  /**
   * Remove an item from a playlist
   */
  async removeItem(playlistRatingKey: string, itemId: string): Promise<void> {
    await del(`/playlists/${playlistRatingKey}/items/${itemId}`);
  }

  /**
   * Clear all items from a playlist
   */
  async clearItems(playlistRatingKey: string): Promise<void> {
    await del(`/playlists/${playlistRatingKey}/items`);
  }

  /**
   * Reorder items in a playlist
   */
  async reorderItems(
    playlistRatingKey: string,
    itemId: string,
    afterItemId?: string
  ): Promise<void> {
    await put(`/playlists/${playlistRatingKey}/items/${itemId}/move`, {
      after: afterItemId,
    });
  }
}
