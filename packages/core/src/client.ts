import * as v from 'valibot';
import { PlexHTTPError, PlexValidationError, PlexSessionError } from './errors.js';
import { getSession } from './session.js';

/**
 * HTTP methods supported by the client
 */
export type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

/**
 * Request options for API calls
 */
export interface RequestOptions {
  method?: HTTPMethod;
  headers?: Record<string, string>;
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
}

/**
 * Build URL with query parameters
 */
export function buildUrl(
  baseUrl: string,
  path: string,
  params?: Record<string, string | number | boolean | undefined>
): string {
  const url = new URL(path, baseUrl);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }
  
  return url.toString();
}

/**
 * Make an authenticated request to the Plex API
 */
export async function request<TInput, TOutput>(
  path: string,
  options: RequestOptions = {},
  inputSchema?: v.BaseSchema<TInput, TOutput, v.BaseIssue<unknown>>,
  outputSchema?: v.BaseSchema<unknown, TOutput, v.BaseIssue<unknown>>
): Promise<TOutput> {
  const session = getSession();
  
  if (!session.hasSession()) {
    throw new PlexSessionError(
      'No active session. Please call setSession() with your Plex token and base URL.'
    );
  }

  const token = session.getToken()!;
  const baseUrl = session.getBaseUrl()!;

  // Validate input if schema provided
  if (inputSchema && options.body) {
    const result = v.safeParse(inputSchema, options.body);
    if (!result.success) {
      throw new PlexValidationError(result.issues);
    }
  }

  // Build URL with query parameters
  const url = buildUrl(baseUrl, path, options.params);

  // Prepare headers
  const headers: Record<string, string> = {
    'X-Plex-Token': token,
    'Accept': 'application/json',
    ...options.headers,
  };

  // Add Content-Type for requests with body
  if (options.body && options.method !== 'GET') {
    headers['Content-Type'] = 'application/json';
  }

  // Make the request
  const response = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  // Handle non-OK responses
  if (!response.ok) {
    let errorBody: unknown;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = await response.text();
    }

    throw new PlexHTTPError(
      response.status,
      response.statusText,
      url,
      errorBody
    );
  }

  // Parse response
  let data: unknown;
  const contentType = response.headers.get('content-type');
  
  if (contentType?.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  // Validate output if schema provided
  if (outputSchema) {
    const result = v.safeParse(outputSchema, data);
    if (!result.success) {
      throw new PlexValidationError(result.issues);
    }
    return result.output;
  }

  return data as TOutput;
}

/**
 * Convenience method for GET requests
 */
export async function get<TOutput>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
  outputSchema?: v.BaseSchema<unknown, TOutput, v.BaseIssue<unknown>>
): Promise<TOutput> {
  return request<never, TOutput>(
    path,
    { method: 'GET', params },
    undefined,
    outputSchema
  );
}

/**
 * Convenience method for POST requests
 */
export async function post<TInput, TOutput>(
  path: string,
  body: TInput,
  inputSchema?: v.BaseSchema<TInput, TOutput, v.BaseIssue<unknown>>,
  outputSchema?: v.BaseSchema<unknown, TOutput, v.BaseIssue<unknown>>
): Promise<TOutput> {
  return request<TInput, TOutput>(
    path,
    { method: 'POST', body },
    inputSchema,
    outputSchema
  );
}

/**
 * Convenience method for PUT requests
 */
export async function put<TInput, TOutput>(
  path: string,
  body: TInput,
  inputSchema?: v.BaseSchema<TInput, TOutput, v.BaseIssue<unknown>>,
  outputSchema?: v.BaseSchema<unknown, TOutput, v.BaseIssue<unknown>>
): Promise<TOutput> {
  return request<TInput, TOutput>(
    path,
    { method: 'PUT', body },
    inputSchema,
    outputSchema
  );
}

/**
 * Convenience method for DELETE requests
 */
export async function del<TOutput>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
  outputSchema?: v.BaseSchema<unknown, TOutput, v.BaseIssue<unknown>>
): Promise<TOutput> {
  return request<never, TOutput>(
    path,
    { method: 'DELETE', params },
    undefined,
    outputSchema
  );
}
