import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork } from "#mocks";
import { accountEndpoint } from "../../requests/PlexSession.js";
import { signOut } from "../signOut.js";

describe(`signOut`, () => {
  const network = mockNetwork();

  it(`forgets the token even if Plex can't be told, as whoever signs out expects it to be gone`, async () => {
    const session = createSession();
    network.use(
      http.delete(`${accountEndpoint}users/signout`, () => HttpResponse.error())
    );

    await expect(signOut({ session })).rejects.toThrow();

    expect(session.hasToken).toBe(false);
  });
});
