import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { documented } from "#mocks/openapi";
import * as plexkit from "../index.js";
import { operations } from "./operations.js";

/** The rows of the tables in `docs/coverage.md`. */
const rows = readFileSync(
  new URL(`../../../../docs/coverage.md`, import.meta.url),
  `utf8`
)
  .split(`\n`)
  .filter((line) => /^\| `[A-Z]+ /u.test(line))
  .map((line) => {
    const [request = ``, id = ``, status = ``, here = ``] = line
      .split(`|`)
      .slice(1)
      .map((cell) => cell.trim());
    return {
      request: request.replaceAll(`\``, ``),
      id: id.replaceAll(`\``, ``),
      status,
      here
    };
  });

const covered = rows.filter(
  ({ status }) => status === `covered before` || status === `added`
);

describe(`docs/coverage.md`, () => {
  it(`has every operation of Plex's description, so that nobody overlooks a new one`, () => {
    expect(rows.map(({ request, id }) => `${id}: ${request}`)).toStrictEqual(
      expect.arrayContaining(
        documented.map(({ id, method, path }) => `${id}: ${method} ${path}`)
      )
    );
    expect(rows).toHaveLength(documented.length);
  });

  it(`names a function for each that's covered, and that one can be imported`, () => {
    const missing = covered.filter(({ here }) => {
      const name = /^`(?<name>\w+)`/u.exec(here)?.groups?.name ?? ``;
      return typeof Reflect.get(plexkit, name) !== `function`;
    });

    expect(missing).toStrictEqual([]);
  });

  it(`says why for each that's left out`, () => {
    const others = rows.filter((row) => !covered.includes(row));

    expect(
      others.filter(
        ({ status, here }) => status !== `left out` || here.length < 20
      )
    ).toStrictEqual([]);
  });

  it(`has no operation covered that isn't tried in operations.spec.ts`, () => {
    expect(operations.map(({ id }) => id).toSorted()).toStrictEqual(
      covered.map(({ id }) => id).toSorted()
    );
  });
});
