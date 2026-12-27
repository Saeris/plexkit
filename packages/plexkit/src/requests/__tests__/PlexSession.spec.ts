import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import {
  ACCOUNT_TOKEN,
  createSession,
  mockNetwork,
  SERVER,
  SERVER_TOKEN
} from "#mocks";
import { accountEndpoint, PlexSession } from "../PlexSession.js";
import { open, PlexApiError, request } from "../request.js";

describe(`plexSession`, () => {
  const network = mockNetwork();

  it(`only gives plex.tv the account's token, and a server its own, as each could be misused by the other`, async () => {
    const session = createSession();
    const tokens: (string | null)[] = [];
    const keep = ({ request: sent }: { request: Request }): Response => {
      tokens.push(sent.headers.get(`X-Plex-Token`));
      return HttpResponse.json({});
    };
    network.use(
      http.get(`${accountEndpoint}user`, keep),
      http.get(`${SERVER}/identity`, keep)
    );

    await request(`account`, `/user`, undefined, { session });
    await request(`server`, `/identity`, undefined, { session });

    expect(tokens).toStrictEqual([ACCOUNT_TOKEN, SERVER_TOKEN]);
  });

  it.each([
    `https://evil.example/library`,
    `//evil.example/library`,
    `http://10-0-0-2.abc.plex.direct:32400/library`,
    String.raw`\\evil.example\library`
  ])(
    `refuses a path that leads away from the server, or the token would go there: %s`,
    async (path) => {
      await expect(
        request(`server`, path, undefined, { session: createSession() })
      ).rejects.toThrow(`isn't on the media server`);
    }
  );

  it.each([`https://evil.example/pins`, `../../elsewhere`])(
    `refuses a path that leads away from plex.tv's API: %s`,
    async (path) => {
      await expect(
        request(`account`, path, undefined, { session: createSession() })
      ).rejects.toThrow(`isn't on plex.tv`);
    }
  );

  it(`doesn't follow a redirect, which would take the token along`, async () => {
    let followed = false;
    network.use(
      http.get(`${SERVER}/library`, () =>
        HttpResponse.redirect(`https://evil.example/`, 302)
      ),
      http.get(`https://evil.example/`, () => {
        followed = true;
        return HttpResponse.json({});
      })
    );

    await expect(
      request(`server`, `/library`, undefined, { session: createSession() })
    ).rejects.toThrow(PlexApiError);
    expect(followed).toBe(false);
  });

  it(`keeps tokens and queries out of its errors, as those end up in logs`, async () => {
    network.use(
      http.get(`${SERVER}/library`, () =>
        HttpResponse.html(`<h1>Unauthorized</h1>`, { status: 401 })
      )
    );

    const error: unknown = await request(
      `server`,
      `/library`,
      { params: { secret: `query-secret` } },
      { session: createSession() }
    ).catch((thrown: unknown) => thrown);

    expect(error).toMatchObject({ status: 401, code: 0 });
    expect(
      JSON.stringify([error, String(error), (error as Error).stack])
    ).not.toMatch(/query-secret|server-token|account-token/u);
  });

  it(`says what plex.tv had to say about it`, async () => {
    network.use(
      http.get(`${accountEndpoint}pins/1`, () =>
        HttpResponse.json(
          { errors: [{ code: 1020, message: `Code not found or expired` }] },
          { status: 404 }
        )
      )
    );

    await expect(
      request(`account`, `/pins/1`, undefined, { session: createSession() })
    ).rejects.toMatchObject({
      status: 404,
      code: 1020,
      message: expect.stringContaining(`Code not found or expired`) as string
    });
  });

  it(`waits for a server that's still starting up, which answers 503 to everything`, async () => {
    let asked = 0;
    network.use(
      http.get(`${SERVER}/identity`, () => {
        asked += 1;
        return asked === 1
          ? HttpResponse.json(
              {},
              { status: 503, headers: { "Retry-After": `0` } }
            )
          : HttpResponse.json({ up: true });
      })
    );

    await expect(
      request(`server`, `/identity`, undefined, { session: createSession() })
    ).resolves.toStrictEqual({ up: true });
  });

  it(`doesn't make anyone wait for as long as a response likes`, async () => {
    network.use(
      http.get(`${SERVER}/identity`, () =>
        HttpResponse.json(
          {},
          { status: 503, headers: { "Retry-After": `86400` } }
        )
      )
    );

    await expect(
      open(`server`, `/identity`, undefined, { session: createSession() })
    ).rejects.toMatchObject({ status: 503 });
  });

  it(`can go on reading from a server once the account's token is forgotten`, async () => {
    const session = createSession().clearToken();
    const sent: (string | null)[] = [];
    network.use(
      http.get(`${SERVER}/identity`, ({ request: { headers } }) => {
        sent.push(headers.get(`X-Plex-Token`));
        return HttpResponse.json({});
      })
    );

    await request(`server`, `/identity`, undefined, { session });

    expect(session.hasToken).toBe(false);
    expect(sent).toStrictEqual([SERVER_TOKEN]);
  });

  it(`takes a device's name in any language, which a header can't hold`, async () => {
    const session = new PlexSession({
      client: { identifier: `a`, product: `Test`, deviceName: `Zoë’s 電話` }
    });
    network.use(
      http.get(`${accountEndpoint}user`, () => HttpResponse.json({}))
    );

    await expect(
      request(`account`, `/user`, undefined, { session })
    ).resolves.toStrictEqual({});
  });
});
