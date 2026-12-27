// Main client
export { PlexClient } from './client.js';

// Resources
export { Library } from './resources/library.js';
export { Movie } from './resources/movie.js';
export { TV } from './resources/tv.js';
export { Music } from './resources/music.js';
export { Playlist } from './resources/playlist.js';

// Re-export core functionality
export {
  PlexHTTPError,
  PlexValidationError,
  PlexSessionError,
  getSession,
} from '@plexkit/core';

// Export schemas and types
export * from './schemas/common.js';
export * from './schemas/library.js';
export * from './schemas/movie.js';
export * from './schemas/tv.js';
export * from './schemas/music.js';
export * from './schemas/playlist.js';
