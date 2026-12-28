import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _claimPinSchema = v.object({
  PIN: v.object({
    /** What to type in at plex.tv. */
    code: v.string(),
    /** The server's `machineIdentifier`. */
    clientID: v.optional(v.string())
  })
});

export interface ClaimPin extends v.InferOutput<typeof _claimPinSchema> {}

export const claimPinSchema = schema<ClaimPin>(_claimPinSchema);
