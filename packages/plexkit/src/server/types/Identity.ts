import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _identitySchema = v.object({
  MediaContainer: v.object({
    /** The same as the `clientIdentifier` of its entry in `getResources`. */
    machineIdentifier: v.string(),
    version: v.string()
  })
});

export interface Identity extends v.InferOutput<typeof _identitySchema> {}

export const identitySchema = schema<Identity>(_identitySchema);
