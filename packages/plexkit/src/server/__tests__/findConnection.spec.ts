import { describe, expect, it } from "vite-plus/test";
import { delay, http, HttpResponse } from "msw";
import { createSession, mockNetwork } from "#mocks";
import { findConnection } from "../findConnection.js";
import type { Connection } from "../types/Resource.js";

const HOME = `https://192-168-1-2.abc.plex.direct:32400`;
const AWAY = `https://1-2-3-4.abc.plex.direct:32400`;
const RELAY = `https://5-6-7-8.abc.plex.direct:8443`;
const OPEN = `http://192.168.1.2:32400`;

const at = (uri: string, more: Partial<Connection> = {}): Connection => ({
  uri,
  local: false,
  relay: false,
  ...more
});

const SERVER = {
  name: `Den`,
  clientIdentifier: `den`,
  accessToken: `den-token`,
  connections: [at(RELAY, { relay: true }), at(HOME, { local: true }), at(AWAY)]
};

const answers = (
  uri: string,
  machineIdentifier = `den`
): ReturnType<typeof http.get> =>
  http.get(`${uri}/identity`, () =>
    HttpResponse.json({ MediaContainer: { machineIdentifier, version: `1` } })
  );

const never = (uri: string): ReturnType<typeof http.get> =>
  http.get(`${uri}/identity`, async () => {
    await delay(`infinite`);
    return HttpResponse.error();
  });

describe(`findConnection`, () => {
  const network = mockNetwork();
  const session = createSession();

  it(`doesn't wait for addresses that nobody answers at, which take seconds`, async () => {
    network.use(never(HOME), answers(AWAY));

    await expect(findConnection(SERVER, { session })).resolves.toStrictEqual({
      uri: AWAY,
      token: `den-token`
    });
  });

  it(`only goes through Plex when there's no other way, as that's slow`, async () => {
    network.use(answers(RELAY), answers(HOME));
    await expect(findConnection(SERVER, { session })).resolves.toMatchObject({
      uri: HOME
    });

    network.resetHandlers(answers(RELAY), never(HOME), never(AWAY));
    await expect(
      findConnection(SERVER, { session, patience: 50 })
    ).resolves.toMatchObject({ uri: RELAY });
  });

  it(`takes no for an answer from another server at the same address, as every home has the same ones`, async () => {
    network.use(answers(HOME, `the neighbors`), answers(AWAY));

    await expect(findConnection(SERVER, { session })).resolves.toMatchObject({
      uri: AWAY
    });
  });

  it(`doesn't send a token without HTTPS unless it's told to, as others in the network could read it`, async () => {
    const server = { ...SERVER, connections: [at(OPEN, { local: true })] };

    // The network would complain about a request that nobody expected
    await expect(findConnection(server, { session })).rejects.toThrow(
      `Den can't be reached right now`
    );

    network.use(answers(OPEN));
    await expect(
      findConnection(server, { session, insecure: true })
    ).resolves.toMatchObject({ uri: OPEN });
  });

  it(`stops when it's told to`, async () => {
    network.use(never(HOME), never(AWAY));
    const controller = new AbortController();
    const finding = findConnection(SERVER, {
      session,
      signal: controller.signal
    });
    controller.abort(new Error(`Changed my mind`));

    await expect(finding).rejects.toThrow(`Changed my mind`);
  });
});
