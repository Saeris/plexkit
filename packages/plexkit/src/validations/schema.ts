import type * as v from "valibot";

/**
 * Annotate a schema's published type as `v.GenericSchema<T>`, so emitted `.d.ts` files reference `T` by name instead of inlining the schema's entries wherever it's used. The runtime value is unchanged. The same helper as in discordkit and tmdbkit, where the trade-offs are written out.
 *
 * @__NO_SIDE_EFFECTS__
 */
export const schema = <T>(s: v.GenericSchema): v.GenericSchema<T> =>
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  s as v.GenericSchema<T>;
