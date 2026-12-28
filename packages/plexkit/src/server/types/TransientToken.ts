import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _transientTokenSchema = v.object({
  MediaContainer: v.object({
    /** Has all of the rights of the token that asked for it, for up to 48 hours or until the server restarts. Don't log it. */
    token: v.string()
  })
});

export interface TransientToken extends v.InferOutput<
  typeof _transientTokenSchema
> {}

export const transientTokenSchema = schema<TransientToken>(
  _transientTokenSchema
);
