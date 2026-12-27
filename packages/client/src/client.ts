import { getSession } from '@plexkit/core';
import { Library } from './resources/library.js';
import { Movie } from './resources/movie.js';
import { TV } from './resources/tv.js';
import { Music } from './resources/music.js';
import { Playlist } from './resources/playlist.js';

/**
 * Main Plex API client
 */
export class PlexClient {
  public readonly library: Library;
  public readonly movie: Movie;
  public readonly tv: TV;
  public readonly music: Music;
  public readonly playlist: Playlist;

  constructor(token: string, baseUrl: string) {
    // Set session
    getSession().setSession(token, baseUrl);

    // Initialize resources
    this.library = new Library();
    this.movie = new Movie();
    this.tv = new TV();
    this.music = new Music();
    this.playlist = new Playlist();
  }

  /**
   * Clear the current session
   */
  clearSession(): void {
    getSession().clearSession();
  }

  /**
   * Check if a session is active
   */
  hasSession(): boolean {
    return getSession().hasSession();
  }

  /**
   * Get the current token
   */
  getToken(): string | null {
    return getSession().getToken();
  }

  /**
   * Get the current base URL
   */
  getBaseUrl(): string | null {
    return getSession().getBaseUrl();
  }
}
