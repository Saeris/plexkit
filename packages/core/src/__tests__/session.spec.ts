import { describe, it, expect, beforeEach } from 'vitest';
import { SessionManager, getSession } from '../src/session';

describe('SessionManager', () => {
  beforeEach(() => {
    SessionManager.resetInstance();
  });

  it('should be a singleton', () => {
    const instance1 = SessionManager.getInstance();
    const instance2 = SessionManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it('should set and get session data', () => {
    const manager = SessionManager.getInstance();
    manager.setSession('test-token', 'http://localhost:32400');

    expect(manager.getToken()).toBe('test-token');
    expect(manager.getBaseUrl()).toBe('http://localhost:32400');
  });

  it('should remove trailing slash from base URL', () => {
    const manager = SessionManager.getInstance();
    manager.setSession('test-token', 'http://localhost:32400/');

    expect(manager.getBaseUrl()).toBe('http://localhost:32400');
  });

  it('should clear session data', () => {
    const manager = SessionManager.getInstance();
    manager.setSession('test-token', 'http://localhost:32400');
    manager.clearSession();

    expect(manager.getToken()).toBeNull();
    expect(manager.getBaseUrl()).toBeNull();
  });

  it('should check if session exists', () => {
    const manager = SessionManager.getInstance();
    expect(manager.hasSession()).toBe(false);

    manager.setSession('test-token', 'http://localhost:32400');
    expect(manager.hasSession()).toBe(true);

    manager.clearSession();
    expect(manager.hasSession()).toBe(false);
  });

  it('should work with getSession helper', () => {
    const manager = getSession();
    manager.setSession('test-token', 'http://localhost:32400');

    expect(getSession().getToken()).toBe('test-token');
  });

  it('should reset instance', () => {
    const manager = SessionManager.getInstance();
    manager.setSession('test-token', 'http://localhost:32400');

    SessionManager.resetInstance();
    const newManager = SessionManager.getInstance();

    expect(newManager.hasSession()).toBe(false);
  });
});
