import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { ACCOUNT_TOKEN, createSession, mockNetwork } from "#mocks";
import { accountEndpoint } from "../../requests/PlexSession.js";
import { getResourcesAs } from "../getResourcesAs.js";

const SWITCH = `${accountEndpoint}home/users/7b4af7a9/switch`;

describe(`getResourcesAs`, () => {
  const network = mockNetwork();

  it(`lists servers with the other user's token, as the owner's would come with all of their rights`, async () => {
    const session = createSession();
    const tokens: (string | null)[] = [];
    network.use(
      http.post(SWITCH, ({ request }) => {
        tokens.push(request.headers.get(`X-Plex-Token`));
        expect(new URL(request.url).search).toBe(`?pin=0042`);
        return HttpResponse.json({ authToken: `switched` }, { status: 201 });
      }),
      http.get(`${accountEndpoint}resources`, ({ request }) => {
        tokens.push(request.headers.get(`X-Plex-Token`));
        return HttpResponse.json([]);
      })
    );

    await getResourcesAs({ uuid: `7b4af7a9`, pin: `0042` }, { session });

    expect(tokens).toStrictEqual([ACCOUNT_TOKEN, `switched`]);
  });

  it(`doesn't go on as the owner when the switch didn't work`, async () => {
    network.use(http.post(SWITCH, () => HttpResponse.json({})));

    await expect(
      getResourcesAs({ uuid: `7b4af7a9` }, { session: createSession() })
    ).rejects.toThrow(`didn't switch`);
  });
});
