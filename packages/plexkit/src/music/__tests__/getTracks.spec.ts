import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import * as v from "valibot";
import { createSession, mockNetwork, SERVER } from "#mocks";
import { toValidated } from "../../requests/toValidated.js";
import { getTracks, getTracksSchema } from "../getTracks.js";
import { tracksSchema } from "../types/Track.js";

describe(`getTracks`, () => {
  const network = mockNetwork();
  const session = createSession();

  it(`asks for songs rather than artists, and for one page of them`, async () => {
    let sent: Request | undefined;
    network.use(
      http.get(`${SERVER}/library/sections/5/all`, ({ request }) => {
        sent = request;
        return HttpResponse.json({ MediaContainer: { size: 0, totalSize: 9 } });
      })
    );

    const { MediaContainer } = await getTracks(
      {
        sectionId: `5`,
        page: { start: 100, size: 50 },
        filters: { "artist.title": `Queen` }
      },
      { session }
    );

    expect(MediaContainer.totalSize).toBe(9);
    expect(Object.fromEntries(new URL(sent!.url).searchParams)).toStrictEqual({
      "artist.title": `Queen`,
      type: `10`
    });
    expect(sent!.headers.get(`X-Plex-Container-Start`)).toBe(`100`);
    expect(sent!.headers.get(`X-Plex-Container-Size`)).toBe(`50`);
  });

  it(`says so when a server answers with something else than it should`, async () => {
    network.use(
      http.get(`${SERVER}/library/sections/5/all`, () =>
        HttpResponse.json({ MediaContainer: { Metadata: [{ title: 1 }] } })
      )
    );

    await expect(
      toValidated(
        getTracks,
        getTracksSchema,
        tracksSchema
      )({ sectionId: `5` }, { session })
    ).rejects.toThrow(/output schema/u);
  });

  it(`takes songs without an album or an artist, as many files have no tags`, () => {
    expect(
      v.is(tracksSchema, {
        MediaContainer: { Metadata: [{ ratingKey: `1`, title: `Untitled` }] }
      })
    ).toBe(true);
  });
});
