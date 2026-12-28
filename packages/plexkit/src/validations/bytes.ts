import * as v from "valibot";

/** The contents of a file. */
export const fileDataSchema = v.union([
  v.string(),
  v.blob(),
  v.instance(ArrayBuffer),
  v.custom<Uint8Array<ArrayBuffer>>((data) => data instanceof Uint8Array)
]);
