import * as v from "valibot";

/**
 * Which items to get, by field. See [Media Queries](https://developer.plex.tv/pms/#section/API-Info/Media-Queries).
 *
 * What to compare with goes at the end of the field, without the last `=`. So `{ "year>>": 2000 }` is what Plex's docs write as `year>>=2000`, and `{ "title=": "Firefly" }` finds only what's called exactly that. A list finds what matches any of its entries. `sort`, `limit` and `group` go in here too.
 */
export const filtersSchema = v.record(
  v.string(),
  v.union([
    v.string(),
    v.number(),
    v.boolean(),
    v.array(v.union([v.string(), v.number()]))
  ])
);

export type Filters = v.InferOutput<typeof filtersSchema>;
