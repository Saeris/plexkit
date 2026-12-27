type ParamValue =
  | ReadonlyArray<number | string>
  | boolean
  | number
  | string
  | null
  | undefined;

/** The query params that the typed helpers take. Those that are `null` or `undefined` are left out. */
export type RequestParams = Partial<Record<string, ParamValue>>;

/** Append query params to a URL. Plex wants lists joined by commas, and `1` or `0` where something is on or off. */
export const addParams = (url: URL, params: RequestParams): URL => {
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) continue;
    url.searchParams.set(
      key,
      typeof value === `boolean` ? String(Number(value)) : String(value)
    );
  }
  return url;
};
