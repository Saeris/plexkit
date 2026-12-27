import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _homeUserSchema = v.object({
  id: v.number(),
  /** What to call them in a request. Plex answers with a `404` to their `id`. */
  uuid: v.string(),
  /** What they're called. It's the only name that a managed user has. */
  title: v.optional(v.string()),
  username: v.nullish(v.string()),
  friendlyName: v.nullish(v.string()),
  thumb: v.nullish(v.string()),
  /** Whether it's the one that the Home belongs to. */
  admin: v.optional(v.boolean()),
  guest: v.optional(v.boolean()),
  /** Whether it's a managed user, who has no account of their own and only sees what they're allowed to. */
  restricted: v.optional(v.boolean()),
  /** Whether it takes a PIN to switch to them. */
  protected: v.optional(v.boolean())
});

export interface HomeUser extends v.InferOutput<typeof _homeUserSchema> {}

/** Someone in a Plex Home. */
export const homeUserSchema = schema<HomeUser>(_homeUserSchema);

const _homeSchema = v.object({
  id: v.optional(v.number()),
  name: v.nullish(v.string()),
  users: v.array(homeUserSchema)
});

export interface Home extends v.InferOutput<typeof _homeSchema> {}

export const homeSchema = schema<Home>(_homeSchema);
