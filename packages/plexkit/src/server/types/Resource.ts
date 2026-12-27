import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _connectionSchema = v.object({
  uri: v.string(),
  /** Whether it's an address in the server's own network. */
  local: v.boolean(),
  /** Whether it goes through a server of Plex, which is slow and only meant as a last resort. */
  relay: v.boolean()
});

export interface Connection extends v.InferOutput<typeof _connectionSchema> {}

export const connectionSchema = schema<Connection>(_connectionSchema);

const _resourceSchema = v.object({
  name: v.string(),
  clientIdentifier: v.string(),
  /** What it can be used for, joined by commas. See {@link isServer}. */
  provides: v.string(),
  /** Whether it belongs to the account that's asking. If so, `accessToken` is that of an admin. */
  owned: v.optional(v.boolean()),
  productVersion: v.nullish(v.string()),
  /** What to send to this one, and to nothing else. */
  accessToken: v.nullish(v.string()),
  connections: v.optional(v.array(connectionSchema))
});

export interface Resource extends v.InferOutput<typeof _resourceSchema> {}

/** Something of an account that can be talked to: a media server, or a player. */
export const resourceSchema = schema<Resource>(_resourceSchema);
