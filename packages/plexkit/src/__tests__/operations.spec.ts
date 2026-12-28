import { safeParse, type BaseIssue } from "valibot";
import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import {
  ACCOUNT_TOKEN,
  createSession,
  mockNetwork,
  SERVER,
  SERVER_TOKEN
} from "#mocks";
import { documented } from "#mocks/openapi";
import { operations } from "./operations.js";

/** What Plex documents by one name, and stands for params of any name: the filters of a media query, settings, and fields to edit. */
const anyName = new Set([`args`, `composite`, `mediaQuery`, `prefs`]);

/** Params that Plex doesn't list with the operation, but describes elsewhere in its docs, in the text or in an example. */
const elsewhere: Readonly<Partial<Record<string, RegExp>>> = {
  eventsourceGetSlash: /^filters$/u,
  libraryMetadataGetSlash: /^includeOptionalElements$/u,
  librarySectionGetAutocomplete: /^\w+\.query$/u,
  librarySectionPutAll: /^(?:id|\w+\.locked)$/u,
  livetvDvrPutPrefs: /./u,
  mediaGrabberDevicesDevicePutPrefs: /./u,
  playlistGetSlash: /./u,
  playlistPostSlash: /./u,
  playlistPutPlaylist: /./u,
  statusGetHistoryAll: /^viewedAt>$/u
};

/** The only one that's sent another way than it's documented. Plex lists it as a `GET` with a body, which `fetch` can't send. */
const methods: Readonly<Partial<Record<string, string>>> = {
  libraryMetadataPostSubtitles: `POST`
};

/** Some of Plex's examples were made from XML, where a number is text. A server that's asked for JSON has numbers. */
const isFromXml = ({ expected, input }: BaseIssue<unknown>): boolean =>
  typeof input === `string` &&
  ((expected === `number` && /^\d+$/u.test(input)) ||
    (expected === `boolean` && /^[01]$/u.test(input)));

const byId = new Map(documented.map((operation) => [operation.id, operation]));

const find = (id: string) => {
  const operation = byId.get(id);
  if (!operation) throw new Error(`Plex doesn't document ${id}`);
  return operation;
};

/** What a path has to look like. Whatever goes in a brace can't have a slash that isn't escaped, as it would lead to another path. Extensions are optional, as Plex only documents some because OpenAPI has no other way to put it. */
const toPattern = (path: string): RegExp =>
  new RegExp(
    `^${path
      .replace(/\.\{ext\}$/u, ``)
      .split(/\{\w+\}|\*/u)
      .map((part) => part.replaceAll(/[.+?^$()[\]\\|]/gu, `\\$&`))
      .join(`[^/]+`)}$`,
    `u`
  );

describe(`every operation`, () => {
  const network = mockNetwork();

  it.each(operations)(
    `$id asks the media server for what Plex documents, with the server's token and only in a header`,
    async ({ run, sent }) => {
      const requests: Request[] = [];
      network.use(
        http.all(`${SERVER}/*`, ({ request }) => {
          requests.push(request);
          return HttpResponse.json({ MediaContainer: {} });
        })
      );

      await run({ session: createSession() });

      expect(requests).toHaveLength(1);
      const [{ method, url, headers }] = requests as [Request];
      expect(`${method} ${url.slice(SERVER.length)}`).toBe(sent);
      expect(headers.get(`X-Plex-Token`)).toBe(SERVER_TOKEN);
      expect(url).not.toContain(SERVER_TOKEN);
      expect(JSON.stringify([url, ...headers])).not.toContain(ACCOUNT_TOKEN);
    }
  );

  it.each(operations)(
    `$id is sent as it's written in Plex's docs`,
    ({ id, sent }) => {
      const { method, path, params } = find(id);
      const [verb, target = ``] = sent.split(` `);
      const url = new URL(target, SERVER);
      const known = params.map(({ name }) => name);
      const unknown = [...url.searchParams.keys()].filter(
        (name) =>
          !known.includes(name.replace(/\[.*$/u, ``)) &&
          !known.some((one) => anyName.has(one)) &&
          !elsewhere[id]?.test(name)
      );

      expect(verb).toBe(methods[id] ?? method);
      expect(url.pathname).toMatch(toPattern(path));
      expect(unknown).toStrictEqual([]);
    }
  );

  it.each(
    operations.flatMap(({ id, answer }) =>
      answer
        ? find(id).examples.map((example) => ({ id, answer, example }))
        : []
    )
  )(`$id has a type that Plex's own example fits`, ({ answer, example }) => {
    const { issues = [] } = safeParse(answer, example);

    expect(issues.filter((issue) => !isFromXml(issue))).toStrictEqual([]);
  });
});
