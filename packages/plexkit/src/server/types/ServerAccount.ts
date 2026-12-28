import * as v from "valibot";
import { schema } from "../../validations/schema.js";

/** The fields of a `ServerAccount`, for something that has more than those. */
export const serverAccountEntries = {
  username: v.optional(v.string()),
  /** `ok`, `none`, `invalid` or `unknown`. */
  signInState: v.optional(v.string()),
  /** `mapped`, `waiting`, `failed` or `unknown`. It being `mapped` doesn't mean that remote access works, which takes an empty `mappingError` and `reachabilityPending` being off as well. */
  mappingState: v.optional(v.string()),
  mappingError: v.optional(v.string()),
  reachabilityPending: v.optional(v.boolean()),
  publicAddress: v.optional(v.string()),
  publicPort: v.optional(v.number()),
  privateAddress: v.optional(v.string()),
  privatePort: v.optional(v.number()),
  subscriptionActive: v.optional(v.boolean()),
  subscriptionState: v.optional(v.string()),
  /** Joined by commas. */
  subscriptionFeatures: v.optional(v.string())
};

const _serverAccountSchema = v.object(serverAccountEntries);

export interface ServerAccount extends v.InferOutput<
  typeof _serverAccountSchema
> {}

/** Whether the server is signed in to plex.tv, and whether it can be reached from outside. */
export const serverAccountSchema = schema<ServerAccount>(_serverAccountSchema);

const _serverAccountStatusSchema = v.object({
  MyPlex: v.object({
    ...serverAccountEntries
  })
});

export interface ServerAccountStatus extends v.InferOutput<
  typeof _serverAccountStatusSchema
> {}

export const serverAccountStatusSchema = schema<ServerAccountStatus>(
  _serverAccountStatusSchema
);
