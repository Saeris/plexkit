// Session management
export { SessionManager, getSession } from './session.js';

// HTTP client
export { request, get, post, put, del, buildUrl } from './client.js';
export type { HTTPMethod, RequestOptions } from './client.js';

// Errors
export { PlexHTTPError, PlexValidationError, PlexSessionError } from './errors.js';
