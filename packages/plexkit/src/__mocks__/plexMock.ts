import { afterAll, afterEach, beforeAll } from "vite-plus/test";
import { setupServer, type SetupServer } from "msw/node";
import { PlexSession } from "../requests/PlexSession.js";

export const ACCOUNT_TOKEN = `account-token`;
export const SERVER_TOKEN = `server-token`;
export const SERVER = `https://10-0-0-2.abc.plex.direct:32400`;

/** Someone who's signed in, and has picked a server */
export const createSession = (): PlexSession => {
  const session = new PlexSession({
    client: { identifier: `test-client`, product: `Test` },
    token: ACCOUNT_TOKEN,
    server: { uri: SERVER, token: SERVER_TOKEN }
  });
  session.retryDelay = 1;
  return session;
};

/** Stands in for the network. Any request that a spec didn't expect fails it. */
export const mockNetwork = (): SetupServer => {
  const server = setupServer();
  beforeAll(() => {
    server.listen({ onUnhandledRequest: `error` });
  });
  afterEach(() => {
    server.resetHandlers();
  });
  afterAll(() => {
    server.close();
  });
  return server;
};
