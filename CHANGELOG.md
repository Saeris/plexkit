# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-01-XX

### Added

#### Core Package (@plexkit/core)
- HTTP client with automatic token authentication
- Singleton session manager for API credentials
- Request/response validation with Valibot schemas
- Custom error types (PlexHTTPError, PlexValidationError, PlexSessionError)
- Type-safe HTTP methods (GET, POST, PUT, DELETE)
- URL builder with query parameter support

#### Client Package (@plexkit/client)
- Main PlexClient class for easy API access
- Library resource for managing library sections
  - Get all sections
  - Get specific section
  - Refresh and scan sections
- Movie resource for managing movies
  - Get all movies with filtering
  - Get recently added movies
  - Get movie details
  - Update movie metadata
  - Mark as watched/unwatched
  - Rate movies
- TV resource for managing TV shows
  - Get all shows with filtering
  - Get show/season/episode details
  - Get on deck episodes
  - Mark episodes/seasons/shows as watched
- Music resource for managing music
  - Get artists, albums, and tracks
  - Filter and sort music
  - Mark tracks as played
  - Rate albums and tracks
- Playlist resource for managing playlists
  - Get all playlists
  - Create, update, and delete playlists
  - Add and remove items
  - Reorder playlist items
- Comprehensive Valibot schemas for all resources
- Full TypeScript type definitions
- Comprehensive test coverage with Vitest and MSW

### Infrastructure
- Yarn workspace monorepo setup
- ESM-only package configuration
- TypeScript with strict mode enabled
- Vitest for testing with MSW for API mocking
- tsup for building packages
- ESLint for code quality
- Comprehensive documentation and examples

[0.1.0]: https://github.com/yourusername/plexkit/releases/tag/v0.1.0
