import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import {
  ACCOUNT_TOKEN,
  createSession,
  mockNetwork,
  SERVER,
  SERVER_TOKEN
} from "#mocks";
import { reloadGuide } from "../../dvr/reloadGuide.js";
import { getSectionItems } from "../../library/getSectionItems.js";
import { writeLogLines } from "../../log/writeLogLines.js";
import { addSubtitles } from "../../metadata/addSubtitles.js";
import { openArtwork } from "../../metadata/openArtwork.js";
import { uploadArtwork } from "../../metadata/uploadArtwork.js";
import { updateSettings } from "../../preferences/updateSettings.js";
import { markPlayed } from "../../timeline/markPlayed.js";
import { accountEndpoint } from "../PlexSession.js";
import { PlexApiError, request } from "../request.js";

describe(`request`, () => {
  const network = mockNetwork();
  const session = createSession();

  it.each([
    { target: `server`, url: `${SERVER}/upload`, token: SERVER_TOKEN },
    { target: `account`, url: `${accountEndpoint}upload`, token: ACCOUNT_TOKEN }
  ] as const)(
    `sends the $target nothing but its own token, also with a file or a PATCH`,
    async ({ target, url, token }) => {
      const sent: string[] = [];
      network.use(
        http.all(url, ({ request: { method, url: to, headers } }) => {
          sent.push(`${method} ${to} ${headers.get(`X-Plex-Token`)}`);
          return new HttpResponse(null, { status: 204 });
        })
      );

      await request(
        target,
        `/upload`,
        { method: `PATCH`, body: {} },
        { session }
      );
      await request(
        target,
        `/upload`,
        {
          method: `POST`,
          data: `text`,
          headers: { "Content-Type": `text/plain` }
        },
        { session }
      );

      expect(sent).toStrictEqual([
        `PATCH ${url} ${token}`,
        `POST ${url} ${token}`
      ]);
    }
  );

  it(`sends a file as it is, or it would arrive as something else`, async () => {
    const bytes = new Uint8Array([0, 255, 10]);
    let received: unknown;
    let type: string | null = null;
    network.use(
      http.post(
        `${SERVER}/library/metadata/1/thumb`,
        async ({ request: sent }) => {
          type = sent.headers.get(`Content-Type`);
          received = new Uint8Array(await sent.arrayBuffer());
          return new HttpResponse(null);
        }
      )
    );

    await uploadArtwork(
      { ratingKey: `1`, element: `thumb`, data: bytes },
      { session }
    );

    expect(received).toStrictEqual(bytes);
    expect(type).toBe(`application/octet-stream`);
  });

  it(`sends no body along with subtitles that the server reads from the web`, async () => {
    let body: string | null = null;
    network.use(
      http.post(
        `${SERVER}/library/metadata/1/subtitles`,
        async ({ request: sent }) => {
          body = await sent.text();
          return new HttpResponse(null);
        }
      )
    );

    await addSubtitles(
      { ratingKey: `1`, url: `https://a.example/b.srt` },
      { session }
    );

    expect(body).toBe(``);
  });

  it(`keeps each message on a line of its own in the log, even with a line break in it`, async () => {
    let body = ``;
    network.use(
      http.post(`${SERVER}/log`, async ({ request: sent }) => {
        body = await sent.text();
        return new HttpResponse(null);
      })
    );

    await writeLogLines(
      {
        lines: [{ level: 0, message: `one\ntwo & more` }, { message: `three` }]
      },
      { session }
    );

    expect(body).toBe(`level=0&message=one%0Atwo%20%26%20more\nmessage=three`);
  });

  it(`says which setting a server didn't take, and why, but not what it was to be`, async () => {
    network.use(
      http.patch(`${SERVER}/*/settings`, () =>
        HttpResponse.json(
          {
            MediaContainer: {
              size: 1,
              Error: [{ id: `ButlerStartHour`, reason: `out of range` }]
            }
          },
          { status: 400 }
        )
      )
    );

    const error: unknown = await updateSettings(
      { settings: { ButlerStartHour: 99, FriendlyName: `private-name` } },
      { session }
    ).catch((thrown: unknown) => thrown);

    expect(error).toBeInstanceOf(PlexApiError);
    expect(String(error)).toContain(`ButlerStartHour: out of range`);
    expect(String(error)).not.toContain(`private-name`);
    expect(String(error)).not.toContain(SERVER_TOKEN);
  });

  it.each([
    HttpResponse.html(`<html><body>OK</body></html>`),
    new HttpResponse(null, { status: 204 })
  ])(
    `takes a page of HTML or nothing at all as an answer, where all it says is that it worked`,
    async (answer) => {
      network.use(http.put(`${SERVER}/*/scrobble`, () => answer));

      await expect(
        markPlayed({ ratingKey: `1` }, { session })
      ).resolves.toBeUndefined();
    }
  );

  it(`says which activity to look for while a server goes on working, if there's one`, async () => {
    network.use(
      http.post(
        `${SERVER}/livetv/dvrs/1/reloadGuide`,
        () => new HttpResponse(null, { headers: { "X-Plex-Activity": `abc` } }),
        { once: true }
      ),
      http.post(
        `${SERVER}/livetv/dvrs/2/reloadGuide`,
        () => new HttpResponse(null)
      )
    );

    await expect(reloadGuide({ dvrId: `1` }, { session })).resolves.toBe(`abc`);
    await expect(reloadGuide({ dvrId: `2` }, { session })).resolves.toBeNull();
  });

  it(`asks for a page in headers, as the query of a list is all filters`, async () => {
    let sent: Request | undefined;
    network.use(
      http.get(`${SERVER}/library/sections/1/all`, ({ request: received }) => {
        sent = received;
        return HttpResponse.json({ MediaContainer: { size: 0 } });
      })
    );

    await getSectionItems(
      {
        sectionId: `1`,
        filters: { "year>>": 2000, unwatched: true, genre: [1, 2] },
        page: { start: 100, size: 50 }
      },
      { session }
    );

    expect(sent?.headers.get(`X-Plex-Container-Start`)).toBe(`100`);
    expect(sent?.headers.get(`X-Plex-Container-Size`)).toBe(`50`);
    expect([...new URL(sent?.url ?? ``).searchParams]).toStrictEqual([
      [`year>>`, `2000`],
      [`unwatched`, `1`],
      [`genre`, `1,2`]
    ]);
  });

  it(`gives a picture as bytes, and not as text`, async () => {
    const bytes = new Uint8Array([255, 216, 0]);
    network.use(
      http.get(
        `${SERVER}/library/metadata/1/thumb/7`,
        () =>
          new HttpResponse(bytes, { headers: { "Content-Type": `image/jpeg` } })
      )
    );

    const response = await openArtwork(
      { ratingKey: `1`, element: `thumb`, timestamp: 7 },
      { session }
    );

    expect(new Uint8Array(await response.arrayBuffer())).toStrictEqual(bytes);
  });
});
