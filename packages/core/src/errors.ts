/**
 * Custom error class for Plex API HTTP errors
 */
export class PlexHTTPError extends Error {
  public readonly status: number;
  public readonly statusText: string;
  public readonly url: string;
  public readonly body?: unknown;

  constructor(
    status: number,
    statusText: string,
    url: string,
    body?: unknown
  ) {
    super(`HTTP ${status}: ${statusText} - ${url}`);
    this.name = 'PlexHTTPError';
    this.status = status;
    this.statusText = statusText;
    this.url = url;
    this.body = body;

    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, PlexHTTPError);
    }
  }
}

/**
 * Custom error class for Plex API validation errors
 */
export class PlexValidationError extends Error {
  public readonly issues: unknown[];

  constructor(issues: unknown[]) {
    super('Validation failed');
    this.name = 'PlexValidationError';
    this.issues = issues;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, PlexValidationError);
    }
  }
}

/**
 * Custom error class for session errors
 */
export class PlexSessionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PlexSessionError';

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, PlexSessionError);
    }
  }
}
