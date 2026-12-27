import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import * as v from 'valibot';
import { get, post, put, del, buildUrl } from '../src/client';
import { SessionManager } from '../src/session';
import { PlexHTTPError, PlexValidationError, PlexSessionError } from '../src/errors';

const server = setupServer();

describe('HTTP Client', () => {
  beforeEach(() => {
    SessionManager.resetInstance();
    SessionManager.getInstance().setSession('test-token', 'http://localhost:32400');
    server.listen({ onUnhandledRequest: 'error' });
  });

  afterEach(() => {
    server.resetHandlers();
    server.close();
  });

  describe('buildUrl', () => {
    it('should build URL without params', () => {
      const url = buildUrl('http://localhost:32400', '/library/sections');
      expect(url).toBe('http://localhost:32400/library/sections');
    });

    it('should build URL with params', () => {
      const url = buildUrl('http://localhost:32400', '/library/sections', {
        type: 'movie',
        unwatched: true,
        limit: 10,
      });
      expect(url).toContain('type=movie');
      expect(url).toContain('unwatched=true');
      expect(url).toContain('limit=10');
    });

    it('should skip undefined params', () => {
      const url = buildUrl('http://localhost:32400', '/library/sections', {
        type: 'movie',
        unwatched: undefined,
      });
      expect(url).toContain('type=movie');
      expect(url).not.toContain('unwatched');
    });
  });

  describe('get', () => {
    it('should make GET request with token', async () => {
      server.use(
        http.get('http://localhost:32400/library/sections', ({ request }) => {
          const token = request.headers.get('X-Plex-Token');
          expect(token).toBe('test-token');
          return HttpResponse.json({ size: 2 });
        })
      );

      const result = await get('/library/sections');
      expect(result).toEqual({ size: 2 });
    });

    it('should validate output with schema', async () => {
      const schema = v.object({
        size: v.number(),
      });

      server.use(
        http.get('http://localhost:32400/library/sections', () => {
          return HttpResponse.json({ size: 2 });
        })
      );

      const result = await get('/library/sections', undefined, schema);
      expect(result).toEqual({ size: 2 });
    });

    it('should throw validation error for invalid output', async () => {
      const schema = v.object({
        size: v.number(),
      });

      server.use(
        http.get('http://localhost:32400/library/sections', () => {
          return HttpResponse.json({ size: 'invalid' });
        })
      );

      await expect(get('/library/sections', undefined, schema)).rejects.toThrow(
        PlexValidationError
      );
    });

    it('should throw HTTP error for non-OK response', async () => {
      server.use(
        http.get('http://localhost:32400/library/sections', () => {
          return HttpResponse.json({ error: 'Not found' }, { status: 404 });
        })
      );

      await expect(get('/library/sections')).rejects.toThrow(PlexHTTPError);
    });

    it('should throw session error when no session', async () => {
      SessionManager.getInstance().clearSession();

      await expect(get('/library/sections')).rejects.toThrow(PlexSessionError);
    });
  });

  describe('post', () => {
    it('should make POST request with body', async () => {
      const inputSchema = v.object({
        title: v.string(),
      });

      const outputSchema = v.object({
        id: v.number(),
        title: v.string(),
      });

      server.use(
        http.post('http://localhost:32400/playlists', async ({ request }) => {
          const body = await request.json();
          expect(body).toEqual({ title: 'My Playlist' });
          return HttpResponse.json({ id: 1, title: 'My Playlist' });
        })
      );

      const result = await post(
        '/playlists',
        { title: 'My Playlist' },
        inputSchema,
        outputSchema
      );

      expect(result).toEqual({ id: 1, title: 'My Playlist' });
    });

    it('should validate input with schema', async () => {
      const inputSchema = v.object({
        title: v.string(),
      });

      await expect(
        post('/playlists', { title: 123 } as any, inputSchema)
      ).rejects.toThrow(PlexValidationError);
    });
  });

  describe('put', () => {
    it('should make PUT request', async () => {
      const inputSchema = v.object({
        title: v.string(),
      });

      server.use(
        http.put('http://localhost:32400/playlists/1', async ({ request }) => {
          const body = await request.json();
          expect(body).toEqual({ title: 'Updated' });
          return HttpResponse.json({ id: 1, title: 'Updated' });
        })
      );

      const result = await put('/playlists/1', { title: 'Updated' }, inputSchema);
      expect(result).toEqual({ id: 1, title: 'Updated' });
    });
  });

  describe('del', () => {
    it('should make DELETE request', async () => {
      server.use(
        http.delete('http://localhost:32400/playlists/1', () => {
          return new HttpResponse(null, { status: 204 });
        })
      );

      await del('/playlists/1');
    });
  });
});
