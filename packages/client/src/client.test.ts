import { describe, it, expect, beforeEach } from 'vitest';
import { SessionManager } from '@plexkit/core';
import { PlexClient } from '../src/client';

describe('PlexClient', () => {
  beforeEach(() => {
    SessionManager.resetInstance();
  });

  it('should initialize with token and base URL', () => {
    const client = new PlexClient('test-token', 'http://localhost:32400');

    expect(client.hasSession()).toBe(true);
    expect(client.getToken()).toBe('test-token');
    expect(client.getBaseUrl()).toBe('http://localhost:32400');
  });

  it('should initialize all resources', () => {
    const client = new PlexClient('test-token', 'http://localhost:32400');

    expect(client.library).toBeDefined();
    expect(client.movie).toBeDefined();
    expect(client.tv).toBeDefined();
    expect(client.music).toBeDefined();
    expect(client.playlist).toBeDefined();
  });

  it('should clear session', () => {
    const client = new PlexClient('test-token', 'http://localhost:32400');
    client.clearSession();

    expect(client.hasSession()).toBe(false);
    expect(client.getToken()).toBeNull();
    expect(client.getBaseUrl()).toBeNull();
  });

  it('should remove trailing slash from base URL', () => {
    const client = new PlexClient('test-token', 'http://localhost:32400/');

    expect(client.getBaseUrl()).toBe('http://localhost:32400');
  });
});
