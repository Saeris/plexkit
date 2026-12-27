/**
 * Session manager for Plex API authentication
 * Manages API token storage and retrieval
 */
export class SessionManager {
  private static instance: SessionManager;
  private token: string | null = null;
  private baseUrl: string | null = null;

  private constructor() {}

  /**
   * Get the singleton instance of SessionManager
   */
  public static getInstance(): SessionManager {
    if (!SessionManager.instance) {
      SessionManager.instance = new SessionManager();
    }
    return SessionManager.instance;
  }

  /**
   * Set the Plex authentication token and base URL
   */
  public setSession(token: string, baseUrl: string): void {
    this.token = token;
    this.baseUrl = baseUrl.replace(/\/$/, ''); // Remove trailing slash
  }

  /**
   * Get the current authentication token
   */
  public getToken(): string | null {
    return this.token;
  }

  /**
   * Get the base URL for the Plex server
   */
  public getBaseUrl(): string | null {
    return this.baseUrl;
  }

  /**
   * Clear the current session
   */
  public clearSession(): void {
    this.token = null;
    this.baseUrl = null;
  }

  /**
   * Check if a session is active
   */
  public hasSession(): boolean {
    return this.token !== null && this.baseUrl !== null;
  }

  /**
   * Reset the singleton instance (useful for testing)
   */
  public static resetInstance(): void {
    SessionManager.instance = new SessionManager();
  }
}

/**
 * Convenience function to get the SessionManager instance
 */
export const getSession = (): SessionManager => SessionManager.getInstance();
