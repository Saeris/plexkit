import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork } from "#mocks";
import { accountEndpoint } from "../../requests/PlexSession.js";
import { authUrl } from "../authUrl.js";
import { createPin } from "../createPin.js";

describe(`signing in`, () => {
  const network = mockNetwork();
  const session = createSession();

  it(`asks for the long code by default, as the short one can be guessed`, async () => {
    let asked: URL | undefined;
    network.use(
      http.post(`${accountEndpoint}pins`, ({ request }) => {
        asked = new URL(request.url);
        return HttpResponse.json({ id: 1, code: `long`, authToken: null });
      })
    );

    await createPin({}, { session });

    expect(asked?.search).toBe(`?strong=1`);
  });

  it(`puts everything after the #, where Plex looks for it`, () => {
    const url = authUrl(
      { code: `a b` },
      { session, forwardUrl: `https://app.example/back?x=1` }
    );

    const [page, query] = url.split(`#?`);
    expect(page).toBe(`https://app.plex.tv/auth`);
    expect(Object.fromEntries(new URLSearchParams(query))).toStrictEqual({
      clientID: `test-client`,
      code: `a b`,
      "context[device][product]": `Test`,
      forwardUrl: `https://app.example/back?x=1`
    });
  });
});
