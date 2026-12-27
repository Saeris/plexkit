# @plexkit/client

High-level TypeScript client for the Plex Media Server API. Built on top of `@plexkit/core` with resource-based organization and full type safety.

## Features

- 🎯 Full TypeScript support with type inference
- 📦 Organized by resource types (Movies, TV, Music, Playlists, Library)
- ✅ Request and response validation with Valibot
- 🔄 Automatic authentication handling
- 🧪 Comprehensive test coverage

## Installation

```bash
npm install @plexkit/client
```

## Quick Start

```typescript
import { PlexClient } from '@plexkit/client';

const client = new PlexClient('your-plex-token', 'http://localhost:32400');

// Get all movies
const movies = await client.movie.getAll({ sectionId: '1' });

// Get TV shows
const shows = await client.tv.getShows({ sectionId: '2' });
```

## Resources

### PlexClient

Main client class that provides access to all resources.

```typescript
const client = new PlexClient(token, baseUrl);

// Access resources
client.library
client.movie
client.tv
client.music
client.playlist
```

### Library

Manage Plex library sections.

```typescript
// Get all sections
const sections = await client.library.getSections();

// Get specific section
const section = await client.library.getSection('1');

// Refresh library
await client.library.refreshSection('1');

// Scan for new content
await client.library.scanSection('1');
```

### Movie

Work with movies.

```typescript
// Get all movies in a section
const movies = await client.movie.getAll({
  sectionId: '1',
  unwatched: true,
  limit: 50,
});

// Get recently added
const recent = await client.movie.getRecentlyAdded('1', 10);

// Get specific movie
const movie = await client.movie.get({ ratingKey: '100' });

// Update movie metadata
await client.movie.update({
  ratingKey: '100',
  title: 'New Title',
  summary: 'Updated summary',
});

// Mark as watched/unwatched
await client.movie.markWatched('100');
await client.movie.markUnwatched('100');

// Rate movie (0-10)
await client.movie.rate('100', 8);
```

### TV

Manage TV shows, seasons, and episodes.

```typescript
// Get all shows
const shows = await client.tv.getShows({
  sectionId: '2',
  unwatched: true,
});

// Get specific show
const show = await client.tv.getShow({ ratingKey: '200' });

// Get seasons
const seasons = await client.tv.getSeasons({ showRatingKey: '200' });

// Get episodes
const episodes = await client.tv.getEpisodes({ seasonRatingKey: '201' });

// Get on deck (continue watching)
const onDeck = await client.tv.getOnDeck();
const sectionOnDeck = await client.tv.getOnDeck('2');

// Mark as watched
await client.tv.markEpisodeWatched('300');
await client.tv.markSeasonWatched('201');
await client.tv.markShowWatched('200');

// Mark as unwatched
await client.tv.markEpisodeUnwatched('300');
```

### Music

Browse and manage music libraries.

```typescript
// Get all artists
const artists = await client.music.getArtists({
  sectionId: '3',
  sort: 'titleSort',
  limit: 50,
});

// Get specific artist
const artist = await client.music.getArtist('400');

// Get albums
const albums = await client.music.getAlbums({
  artistRatingKey: '400',
});

// Get all albums in section
const allAlbums = await client.music.getAlbums({
  sectionId: '3',
  year: 2020,
});

// Get specific album
const album = await client.music.getAlbum('500');

// Get tracks
const tracks = await client.music.getTracks({
  albumRatingKey: '500',
});

// Get specific track
const track = await client.music.getTrack('600');

// Mark track as played
await client.music.markTrackPlayed('600');

// Rate album or track
await client.music.rate('500', 9);
```

### Playlist

Create and manage playlists.

```typescript
// Get all playlists
const playlists = await client.playlist.getAll();

// Filter by type
const audioPlaylists = await client.playlist.getAll({
  playlistType: 'audio',
});

// Get specific playlist
const playlist = await client.playlist.get({ ratingKey: '700' });

// Create playlist
const newPlaylist = await client.playlist.create({
  title: 'My Playlist',
  type: 'audio',
  smart: false,
});

// Update playlist
await client.playlist.update({
  ratingKey: '700',
  title: 'Updated Title',
  summary: 'New description',
});

// Add items to playlist
await client.playlist.addItems({
  playlistRatingKey: '700',
  uri: 'library://...',
});

// Remove item
await client.playlist.removeItem('700', '800');

// Clear all items
await client.playlist.clearItems('700');

// Reorder items
await client.playlist.reorderItems('700', '800', '801');

// Delete playlist
await client.playlist.delete({ ratingKey: '700' });
```

## Type Safety

All API methods include full TypeScript types:

```typescript
import type {
  MovieMetadata,
  TVShowMetadata,
  AlbumMetadata,
  PlaylistMetadata,
} from '@plexkit/client';

const movies = await client.movie.getAll({ sectionId: '1' });
// movies.MediaContainer.Metadata is typed as MovieMetadata[]

const shows = await client.tv.getShows({ sectionId: '2' });
// shows.MediaContainer.Metadata is typed as TVShowMetadata[]
```

## Error Handling

```typescript
import {
  PlexHTTPError,
  PlexValidationError,
  PlexSessionError,
} from '@plexkit/client';

try {
  const movies = await client.movie.getAll({ sectionId: '1' });
} catch (error) {
  if (error instanceof PlexHTTPError) {
    console.error('HTTP Error:', error.status, error.statusText);
    console.error('Response:', error.body);
  } else if (error instanceof PlexValidationError) {
    console.error('Validation failed:', error.issues);
  } else if (error instanceof PlexSessionError) {
    console.error('No active session');
  }
}
```

## Advanced Usage

### Custom Queries

You can use query parameters for filtering and sorting:

```typescript
const movies = await client.movie.getAll({
  sectionId: '1',
  year: 2020,
  genre: 'Action',
  sort: 'titleSort:desc',
  unwatched: true,
  limit: 25,
});
```

### Direct Core Access

For advanced use cases, you can use the core utilities directly:

```typescript
import { get } from '@plexkit/core';

const customData = await get('/custom/endpoint', {
  param: 'value',
});
```

## License

MIT
