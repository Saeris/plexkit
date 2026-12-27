import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { SessionManager } from '@plexkit/core';
import { Movie } from '../src/resources/movie';

const server = setupServer();

describe('Movie Resource', () => {
  let movie: Movie;

  beforeEach(() => {
    SessionManager.resetInstance();
    SessionManager.getInstance().setSession('test-token', 'http://localhost:32400');
    movie = new Movie();
    server.listen({ onUnhandledRequest: 'error' });
  });

  afterEach(() => {
    server.resetHandlers();
    server.close();
  });

  describe('getAll', () => {
    it('should get all movies from a section', async () => {
      server.use(
        http.get('http://localhost:32400/library/sections/1/all', ({ request }) => {
          const url = new URL(request.url);
          expect(url.searchParams.get('type')).toBe('1');
          
          return HttpResponse.json({
            MediaContainer: {
              size: 2,
              Metadata: [
                {
                  ratingKey: '100',
                  key: '/library/metadata/100',
                  type: 'movie',
                  title: 'Test Movie 1',
                  year: 2020,
                },
                {
                  ratingKey: '101',
                  key: '/library/metadata/101',
                  type: 'movie',
                  title: 'Test Movie 2',
                  year: 2021,
                },
              ],
            },
          });
        })
      );

      const result = await movie.getAll({ sectionId: '1' });
      expect(result.MediaContainer.size).toBe(2);
      expect(result.MediaContainer.Metadata).toHaveLength(2);
    });

    it('should filter movies by year', async () => {
      server.use(
        http.get('http://localhost:32400/library/sections/1/all', ({ request }) => {
          const url = new URL(request.url);
          expect(url.searchParams.get('year')).toBe('2020');
          
          return HttpResponse.json({
            MediaContainer: {
              size: 1,
              Metadata: [
                {
                  ratingKey: '100',
                  key: '/library/metadata/100',
                  type: 'movie',
                  title: 'Test Movie 1',
                  year: 2020,
                },
              ],
            },
          });
        })
      );

      const result = await movie.getAll({ sectionId: '1', year: 2020 });
      expect(result.MediaContainer.Metadata?.[0]?.year).toBe(2020);
    });
  });

  describe('get', () => {
    it('should get a specific movie', async () => {
      server.use(
        http.get('http://localhost:32400/library/metadata/100', () => {
          return HttpResponse.json({
            MediaContainer: {
              size: 1,
              Metadata: [
                {
                  ratingKey: '100',
                  key: '/library/metadata/100',
                  type: 'movie',
                  title: 'Test Movie',
                  year: 2020,
                  summary: 'A test movie',
                },
              ],
            },
          });
        })
      );

      const result = await movie.get({ ratingKey: '100' });
      expect(result.MediaContainer.Metadata?.[0]?.title).toBe('Test Movie');
    });
  });

  describe('markWatched', () => {
    it('should mark a movie as watched', async () => {
      server.use(
        http.get('http://localhost:32400/:/scrobble', ({ request }) => {
          const url = new URL(request.url);
          expect(url.searchParams.get('key')).toBe('100');
          expect(url.searchParams.get('identifier')).toBe('com.plexapp.plugins.library');
          return HttpResponse.json({});
        })
      );

      await movie.markWatched('100');
    });
  });

  describe('rate', () => {
    it('should rate a movie', async () => {
      server.use(
        http.put('http://localhost:32400/library/metadata/100', async ({ request }) => {
          const body = await request.json();
          expect(body).toEqual({ rating: 8 });
          return HttpResponse.json({});
        })
      );

      await movie.rate('100', 8);
    });

    it('should throw error for invalid rating', async () => {
      await expect(movie.rate('100', 11)).rejects.toThrow('Rating must be between 0 and 10');
    });
  });
});
