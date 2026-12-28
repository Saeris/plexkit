import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _topUserSchema = v.object({
  /** Of their account. */
  id: v.optional(v.number()),
  globalViewCount: v.optional(v.number())
});

export interface TopUser extends v.InferOutput<typeof _topUserSchema> {}

/** How often someone has played an item. */
export const topUserSchema = schema<TopUser>(_topUserSchema);

const _topUsersSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Account: v.optional(v.array(topUserSchema))
  })
});

export interface TopUsers extends v.InferOutput<typeof _topUsersSchema> {}

export const topUsersSchema = schema<TopUsers>(_topUsersSchema);
