import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork, SERVER } from "#mocks";
import { openStream } from "../openStream.js";

describe(`openStream`, () => {
  const network = mockNetwork();

  it(`can be given a whole Stream, and keeps the rest of it out of the query`, async () => {
    let query: string | null = null;
    network.use(
      http.get(`${SERVER}/library/streams/7`, ({ request }) => {
        query = new URL(request.url).search;
        return new HttpResponse(`text`);
      })
    );
    const stream = { key: `/library/streams/7`, id: 7, codec: `lrc` };

    await openStream(stream, { session: createSession() });

    expect(query).toBe(``);
  });
});
