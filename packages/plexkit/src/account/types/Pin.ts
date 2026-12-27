import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _pinSchema = v.object({
  id: v.number(),
  code: v.string(),
  /** The token of the account, once they've signed in. */
  authToken: v.nullish(v.string())
});

export interface Pin extends v.InferOutput<typeof _pinSchema> {}

/** A sign-in that's under way. There's more in a real one, which is left alone. */
export const pinSchema = schema<Pin>(_pinSchema);
