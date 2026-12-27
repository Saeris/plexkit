import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork, SERVER } from "#mocks";
import { openPart } from "../openPart.js";

const KEY = `/library/parts/7/1700000000/file.flac`;

describe(`openPart`, () => {
  const network = mockNetwork();
  const session = createSession();

  it(`gives the bytes as they are, and doesn't mention downloading, which the owner may have turned off`, async () => {
    let range: string | null = null;
    let query = ``;
    network.use(
      http.get(`${SERVER}${KEY}`, ({ request }) => {
        range = request.headers.get(`Range`);
        query = new URL(request.url).search;
        return new HttpResponse(new Uint8Array([102, 76]), { status: 206 });
      })
    );

    const response = await openPart(
      { key: KEY, download: false, range: { from: 0, to: 1 } },
      { session }
    );

    expect(range).toBe(`bytes=0-1`);
    expect(query).toBe(``);
    expect(new Uint8Array(await response.arrayBuffer())).toStrictEqual(
      new Uint8Array([102, 76])
    );
  });

  it(`can be told apart from a file that's gone when the owner doesn't allow downloads`, async () => {
    network.use(
      http.get(`${SERVER}${KEY}`, () => new HttpResponse(null, { status: 403 }))
    );

    await expect(
      openPart({ key: KEY, download: true }, { session })
    ).rejects.toMatchObject({ status: 403 });
  });
});
