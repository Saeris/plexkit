import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _watchNowTypeSchema = v.object({
  key: v.optional(v.string()),
  title: v.optional(v.string()),
  type: v.optional(v.string()),
  active: v.optional(v.boolean())
});

export interface WatchNowType extends v.InferOutput<
  typeof _watchNowTypeSchema
> {}

export const watchNowTypeSchema = schema<WatchNowType>(_watchNowTypeSchema);

const _watchNowSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Type: v.optional(v.array(watchNowTypeSchema))
  })
});

export interface WatchNow extends v.InferOutput<typeof _watchNowSchema> {}

export const watchNowSchema = schema<WatchNow>(_watchNowSchema);
