# PlexKit

A TypeScript library for interacting with the Plex Media Server API. Built with type-safety using Valibot for schema validation.

## Features

- 🎯 **Type-safe**: Full TypeScript support with Valibot schema validation
- 📦 **Modular**: Organized by resource types (Movies, TV Shows, Music, Playlists, etc.)
- 🔒 **Secure**: Session management with singleton pattern
- 🧪 **Well-tested**: Comprehensive test coverage with Vitest and MSW
- 🚀 **Modern**: ESM-only, built with latest TypeScript features

## Packages

This is a Yarn monorepo with the following packages:

- **@plexkit/core**: Core HTTP client and session management utilities
- **@plexkit/client**: High-level API client organized by resource types

## Installation

```bash
# Using npm
npm install @plexkit/client

# Using yarn
yarn add @plexkit/client

# Using pnpm
pnpm add @plexkit/client
```

## Quick Start

```typescript
import { PlexClient } from '@plexkit/client';

// Initialize the client
const client = new PlexClient('your-plex-token', 'http://localhost:32400');

// Get all library sections
const sections = await client.library.getSections();

// Get movies from a section
const movies = await client.movie.getAll({ sectionId: '1' });

// Get TV shows
const shows = await client.tv.getShows({ sectionId: '2' });

// Create a playlist
const playlist = await client.playlist.create({
  title: 'My Playlist',
  type: 'audio',
});
```

## API Resources

### Library

Manage your Plex library sections:

```typescript
// Get all library sections
const sections = await client.library.getSections();

// Get a specific section
const section = await client.library.getSection('1');

// Refresh a section
await client.library.refreshSection('1');

// Scan for new content
await client.library.scanSection('1');
```

### Movies

Work with movies:

```typescript
// Get all movies
const movies = await client.movie.getAll({ sectionId: '1' });

// Get recently added movies
const recent = await client.movie.getRecentlyAdded('1', 10);

// Get a specific movie
const movie = await client.movie.get({ ratingKey: '100' });

// Mark as watched
await client.movie.markWatched('100');

// Rate a movie (0-10)
await client.movie.rate('100', 8);
```

### TV Shows

Manage TV shows, seasons, and episodes:

```typescript
// Get all shows
const shows = await client.tv.getShows({ sectionId: '2' });

// Get seasons for a show
const seasons = await client.tv.getSeasons({ showRatingKey: '200' });

// Get episodes for a season
const episodes = await client.tv.getEpisodes({ seasonRatingKey: '201' });

// Get on deck (continue watching)
const onDeck = await client.tv.getOnDeck();

// Mark episode as watched
await client.tv.markEpisodeWatched('300');
```

### Music

Browse and manage music:

```typescript
// Get all artists
const artists = await client.music.getArtists({ sectionId: '3' });

// Get albums for an artist
const albums = await client.music.getAlbums({ artistRatingKey: '400' });

// Get tracks for an album
const tracks = await client.music.getTracks({ albumRatingKey: '500' });

// Mark track as played
await client.music.markTrackPlayed('600');
```

### Playlists

Create and manage playlists:

```typescript
// Get all playlists
const playlists = await client.playlist.getAll();

// Create a new playlist
const playlist = await client.playlist.create({
  title: 'My Playlist',
  type: 'audio',
});

// Add items to playlist
await client.playlist.addItems({
  playlistRatingKey: '700',
  uri: 'library://...',
});

// Delete a playlist
await client.playlist.delete({ ratingKey: '700' });
```

## Error Handling

The library provides custom error types:

```typescript
import { PlexHTTPError, PlexValidationError, PlexSessionError } from '@plexkit/client';

try {
  const movies = await client.movie.getAll({ sectionId: '1' });
} catch (error) {
  if (error instanceof PlexHTTPError) {
    console.error('HTTP Error:', error.status, error.statusText);
  } else if (error instanceof PlexValidationError) {
    console.error('Validation Error:', error.issues);
  } else if (error instanceof PlexSessionError) {
    console.error('Session Error:', error.message);
  }
}
```

## Development

```bash
# Install dependencies
yarn install

# Build all packages
yarn build

# Run tests
yarn test

# Run tests with coverage
yarn test:coverage

# Type check
yarn typecheck
```

## Project Structure

```
plexkit/
├── packages/
│   ├── core/              # Core utilities
│   │   ├── src/
│   │   │   ├── client.ts  # HTTP client
│   │   │   ├── session.ts # Session manager
│   │   │   └── errors.ts  # Error classes
│   │   └── package.json
│   │
│   └── client/            # API client
│       ├── src/
│       │   ├── client.ts  # Main client class
│       │   ├── resources/ # Resource classes
│       │   │   ├── library.ts
│       │   │   ├── movie.ts
│       │   │   ├── tv.ts
│       │   │   ├── music.ts
│       │   │   └── playlist.ts
│       │   └── schemas/   # Valibot schemas
│       │       ├── common.ts
│       │       ├── library.ts
│       │       ├── movie.ts
│       │       ├── tv.ts
│       │       ├── music.ts
│       │       └── playlist.ts
│       └── package.json
│
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
