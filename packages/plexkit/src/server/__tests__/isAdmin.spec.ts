import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork, SERVER } from "#mocks";
import { isAdmin } from "../isAdmin.js";

describe(`isAdmin`, () => {
  const network = mockNetwork();
  const session = createSession();
  const answer = (status: number): void => {
    network.use(
      http.get(`${SERVER}/myplex/account`, () =>
        HttpResponse.json({}, { status })
      )
    );
  };

  it(`tells the owner's token from one that's safe to keep`, async () => {
    answer(200);
    await expect(isAdmin({ session })).resolves.toBe(true);
    answer(403);
    await expect(isAdmin({ session })).resolves.toBe(false);
  });

  it(`doesn't take a server that can't say for a no, or an owner's token would be kept`, async () => {
    answer(500);
    await expect(isAdmin({ session })).rejects.toMatchObject({ status: 500 });
  });
});
