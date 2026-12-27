import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork, SERVER } from "#mocks";
import { search } from "../../search/search.js";
import { getAlbums } from "../getAlbums.js";
import { getArtists } from "../getArtists.js";

describe(`browsing music`, () => {
  const network = mockNetwork();
  const session = createSession();

  it(`asks for artists and albums by the numbers that Plex has for them, or it would answer with something else`, async () => {
    const sent: string[] = [];
    network.use(
      http.get(`${SERVER}/library/sections/5/all`, ({ request }) => {
        sent.push(new URL(request.url).search);
        return HttpResponse.json({ MediaContainer: { size: 0 } });
      })
    );

    await getArtists({ sectionId: `5` }, { session });
    await getAlbums(
      { sectionId: `5`, filters: { "artist.id": `7` } },
      { session }
    );

    expect(sent).toStrictEqual([`?type=8`, `?artist.id=7&type=9`]);
  });

  it(`searches for exactly what was typed`, async () => {
    let asked: string | null = null;
    network.use(
      http.get(`${SERVER}/hubs/search`, ({ request }) => {
        asked = new URL(request.url).searchParams.get(`query`);
        return HttpResponse.json({ MediaContainer: { size: 0 } });
      })
    );

    await search({ query: `AC/DC & 100%+` }, { session });

    expect(asked).toBe(`AC/DC & 100%+`);
  });
});
