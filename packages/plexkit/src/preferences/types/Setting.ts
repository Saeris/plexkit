import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _settingRangeSchema = v.object({
  start: v.number(),
  end: v.number()
});

export interface SettingRange extends v.InferOutput<
  typeof _settingRangeSchema
> {}

/** From where to where a setting goes. It can end before it starts, such as a time of day that goes past midnight. */
export const settingRangeSchema = schema<SettingRange>(_settingRangeSchema);

const _settingItemSchema = v.object({
  id: v.optional(v.string()),
  label: v.optional(v.string()),
  summary: v.optional(v.string()),
  value: v.optional(
    v.union([v.string(), v.number(), v.boolean(), settingRangeSchema])
  ),
  defaultValue: v.optional(
    v.union([v.string(), v.number(), v.boolean(), settingRangeSchema])
  )
});

export interface SettingItem extends v.InferOutput<typeof _settingItemSchema> {}

/** One entry of a setting that's a list. */
export const settingItemSchema = schema<SettingItem>(_settingItemSchema);

const _settingChoiceSchema = v.object({
  value: v.union([v.string(), v.number(), v.boolean()]),
  label: v.string()
});

export interface SettingChoice extends v.InferOutput<
  typeof _settingChoiceSchema
> {}

/** Something that a setting can be set to. */
export const settingChoiceSchema = schema<SettingChoice>(_settingChoiceSchema);

const _settingLimitationSchema = v.object({
  /** `hardware`, `plexPass` or `signIn`. */
  type: v.string()
});

export interface SettingLimitation extends v.InferOutput<
  typeof _settingLimitationSchema
> {}

/** Why a setting is of no use on this server right now. */
export const settingLimitationSchema = schema<SettingLimitation>(
  _settingLimitationSchema
);

const _settingDependencySchema = v.object({
  id: v.string(),
  value: v.union([v.string(), v.number(), v.boolean()]),
  /** `equal` or `notEqual`. It's `equal` if there's none. */
  condition: v.optional(v.string())
});

export interface SettingDependency extends v.InferOutput<
  typeof _settingDependencySchema
> {}

/** A setting that has to be a certain way for another one to matter. */
export const settingDependencySchema = schema<SettingDependency>(
  _settingDependencySchema
);

const _settingFlagsSchema = v.object({
  advanced: v.optional(v.boolean()),
  hidden: v.optional(v.boolean()),
  plexPass: v.optional(v.boolean())
});

export interface SettingFlags extends v.InferOutput<
  typeof _settingFlagsSchema
> {}

/** How to show a setting. Only has those that are on. */
export const settingFlagsSchema = schema<SettingFlags>(_settingFlagsSchema);

const _settingSchema = v.object({
  id: v.string(),
  /** `bool`, `int`, `double`, `text`, `list` or `range`. */
  type: v.string(),
  /** What's in it, if it's a list. */
  elementType: v.optional(v.string()),
  /** What a range goes from and to. */
  rangeElementType: v.optional(v.string()),
  label: v.optional(v.string()),
  summary: v.optional(v.string()),
  /** What it's been set to. If it isn't there, `defaultValue` is what counts. */
  value: v.optional(
    v.union([v.string(), v.number(), v.boolean(), settingRangeSchema])
  ),
  defaultValue: v.optional(
    v.union([v.string(), v.number(), v.boolean(), settingRangeSchema])
  ),
  /** Whether `Enum` only has suggestions. */
  acceptsUnlistedValues: v.optional(v.boolean()),
  group: v.optional(v.string()),
  category: v.optional(v.string()),
  Flags: v.optional(settingFlagsSchema),
  Limitation: v.optional(v.array(settingLimitationSchema)),
  DependsOn: v.optional(v.array(settingDependencySchema)),
  Enum: v.optional(v.array(settingChoiceSchema)),
  Item: v.optional(v.array(settingItemSchema))
});

export interface Setting extends v.InferOutput<typeof _settingSchema> {}

/** A setting of the server, with all there is to know for showing it to someone. */
export const settingSchema = schema<Setting>(_settingSchema);

const _settingNameSchema = v.object({
  value: v.optional(v.string()),
  label: v.optional(v.string())
});

export interface SettingName extends v.InferOutput<typeof _settingNameSchema> {}

/** A group, a category or a kind of limitation, and what to call it. */
export const settingNameSchema = schema<SettingName>(_settingNameSchema);

const _settingsMetaSchema = v.object({
  Group: v.optional(v.array(settingNameSchema)),
  Category: v.optional(v.array(settingNameSchema)),
  LimitationType: v.optional(v.array(settingNameSchema)),
  ValueType: v.optional(v.array(settingNameSchema)),
  Flag: v.optional(v.array(settingNameSchema)),
  DependencyCondition: v.optional(v.array(settingNameSchema))
});

export interface SettingsMeta extends v.InferOutput<
  typeof _settingsMetaSchema
> {}

/** What a setting can be, for `includeMeta`. */
export const settingsMetaSchema = schema<SettingsMeta>(_settingsMetaSchema);

const _settingsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Setting: v.optional(v.array(settingSchema)),
    Meta: v.optional(settingsMetaSchema)
  })
});

export interface Settings extends v.InferOutput<typeof _settingsSchema> {}

export const settingsSchema = schema<Settings>(_settingsSchema);
