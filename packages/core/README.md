# @plexkit/core

Core utilities for the PlexKit library. This package provides the foundational HTTP client and session management for interacting with the Plex API.

## Features

- HTTP client with automatic token authentication
- Singleton session manager for API credentials
- Request/response validation with Valibot
- Custom error types for better error handling
- Type-safe HTTP methods (GET, POST, PUT, DELETE)

## Installation

```bash
npm install @plexkit/core valibot
```

## Usage

### Session Management

```typescript
import { getSession } from '@plexkit/core';

// Set up session
const session = getSession();
session.setSession('your-plex-token', 'http://localhost:32400');

// Check if session exists
if (session.hasSession()) {
  console.log('Session active');
}

// Clear session
session.clearSession();
```

### Making Requests

```typescript
import { get, post, put, del } from '@plexkit/core';
import * as v from 'valibot';

// Define schemas
const ResponseSchema = v.object({
  MediaContainer: v.object({
    size: v.number(),
  }),
});

// Make GET request
const data = await get('/library/sections', undefined, ResponseSchema);

// Make POST request with validation
const InputSchema = v.object({
  title: v.string(),
});

const result = await post(
  '/playlists',
  { title: 'My Playlist' },
  InputSchema,
  ResponseSchema
);
```

### Error Handling

```typescript
import { PlexHTTPError, PlexValidationError, PlexSessionError } from '@plexkit/core';

try {
  const data = await get('/library/sections');
} catch (error) {
  if (error instanceof PlexHTTPError) {
    // HTTP errors (4xx, 5xx)
    console.error(error.status, error.statusText);
  } else if (error instanceof PlexValidationError) {
    // Schema validation errors
    console.error(error.issues);
  } else if (error instanceof PlexSessionError) {
    // Session not initialized
    console.error(error.message);
  }
}
```

## API Reference

### Session Management

#### `SessionManager`

Singleton class for managing Plex authentication.

**Methods:**
- `setSession(token: string, baseUrl: string)` - Set authentication credentials
- `getToken()` - Get current token
- `getBaseUrl()` - Get current base URL
- `hasSession()` - Check if session is active
- `clearSession()` - Clear current session
- `getInstance()` - Get singleton instance (static)

#### `getSession()`

Convenience function to get the SessionManager instance.

### HTTP Client

#### `request<TInput, TOutput>(path, options, inputSchema?, outputSchema?)`

Make an authenticated HTTP request.

**Parameters:**
- `path` - API endpoint path
- `options` - Request options (method, headers, body, params)
- `inputSchema` - Optional Valibot schema for request validation
- `outputSchema` - Optional Valibot schema for response validation

#### `get<TOutput>(path, params?, outputSchema?)`

Make a GET request.

#### `post<TInput, TOutput>(path, body, inputSchema?, outputSchema?)`

Make a POST request.

#### `put<TInput, TOutput>(path, body, inputSchema?, outputSchema?)`

Make a PUT request.

#### `del<TOutput>(path, params?, outputSchema?)`

Make a DELETE request.

### Utilities

#### `buildUrl(baseUrl, path, params?)`

Build a URL with query parameters.

### Error Classes

#### `PlexHTTPError`

Thrown when an HTTP request fails (non-2xx status).

**Properties:**
- `status` - HTTP status code
- `statusText` - HTTP status text
- `url` - Request URL
- `body` - Response body (if available)

#### `PlexValidationError`

Thrown when schema validation fails.

**Properties:**
- `issues` - Array of validation issues

#### `PlexSessionError`

Thrown when attempting to make requests without an active session.

## License

MIT
