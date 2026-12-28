import { readFileSync } from "node:fs";

/** What the specs read from Plex's own description of the media server's API. */
export interface Documented {
  readonly id: string;
  readonly method: string;
  /** With names in braces for what goes in it. */
  readonly path: string;
  readonly params: readonly DocumentedParam[];
  /** Plex's examples of what comes back. */
  readonly examples: readonly unknown[];
}

export interface DocumentedParam {
  readonly name: string;
  readonly in: string;
  readonly required?: boolean;
}

interface Reference {
  readonly $ref?: string;
}

interface Answer extends Reference {
  readonly content?: Readonly<
    Record<
      string,
      {
        readonly example?: unknown;
        readonly examples?: Readonly<Record<string, { value?: unknown }>>;
      }
    >
  >;
}

interface Described {
  readonly operationId: string;
  readonly parameters?: ReadonlyArray<DocumentedParam & Reference>;
  readonly responses: Readonly<Record<string, Answer>>;
}

const file = JSON.parse(
  readFileSync(
    new URL(`../../../../docs/openapi/plex-media-server.json`, import.meta.url),
    `utf8`
  )
) as {
  readonly paths: Readonly<
    Record<
      string,
      Readonly<Record<string, Described>> & Pick<Described, "parameters">
    >
  >;
};

/** Follows a `$ref`, which is a path through the file. */
const follow = <T extends Reference>(value: T): T => {
  if (value.$ref === undefined) return value;
  const found = value.$ref
    .slice(2)
    .split(`/`)
    .map((part) =>
      decodeURIComponent(part.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`))
    )
    .reduce<unknown>((at, part) => (at as Record<string, unknown>)[part], file);
  return follow(found as T);
};

const methods = new Set([`delete`, `get`, `patch`, `post`, `put`]);

export const documented: readonly Documented[] = Object.entries(
  file.paths
).flatMap(([path, { parameters: shared = [], ...operations }]) =>
  Object.entries(operations as Record<string, Described>)
    .filter(([method]) => methods.has(method))
    .map(([method, { operationId, parameters = [], responses }]) => {
      const json = follow(responses[`200`] ?? {}).content?.[`application/json`];
      return {
        id: operationId,
        method: method.toUpperCase(),
        path,
        params: [...shared, ...parameters].map(follow),
        examples: [
          json?.example,
          ...Object.values(json?.examples ?? {}).map(
            (example) =>
              follow(example as Reference & { value?: unknown }).value
          )
        ].filter((example) => example !== undefined)
      };
    })
);
