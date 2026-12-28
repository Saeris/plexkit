import * as v from "valibot";
import { metadataItemSchema } from "../../metadata/types/MetadataItem.js";
import { preferenceSchema } from "../../preferences/types/Preference.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _grabOperationSchema = v.object({
  /** What to cancel it with. */
  id: v.optional(v.string()),
  key: v.optional(v.string()),
  mediaSubscriptionID: v.optional(v.number()),
  mediaIndex: v.optional(v.number()),
  grabberIdentifier: v.optional(v.string()),
  grabberProtocol: v.optional(v.string()),
  percent: v.optional(v.number()),
  currentSize: v.optional(v.number()),
  /** `inactive`, `scheduled`, `inprogress`, `complete`, `cancelled`, `error`, `postprocessing` or `paused`. */
  status: v.optional(v.string()),
  provider: v.optional(v.string()),
  Metadata: v.optional(metadataItemSchema)
});

export interface GrabOperation extends v.InferOutput<
  typeof _grabOperationSchema
> {}

/** A recording that's planned, under way or done. */
export const grabOperationSchema = schema<GrabOperation>(_grabOperationSchema);

const _grabOperationsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MediaGrabOperation: v.optional(v.array(grabOperationSchema))
  })
});

export interface GrabOperations extends v.InferOutput<
  typeof _grabOperationsSchema
> {}

export const grabOperationsSchema = schema<GrabOperations>(
  _grabOperationsSchema
);

const _subscriptionSchema = v.object({
  /** What to ask for it with. */
  key: v.optional(v.string()),
  /** See `MetadataType`. */
  type: v.optional(v.number()),
  title: v.optional(v.string()),
  targetLibrarySectionID: v.optional(v.number()),
  targetSectionLocationID: v.optional(v.number()),
  librarySectionTitle: v.optional(v.string()),
  locationPath: v.optional(v.string()),
  createdAt: v.optional(v.number()),
  airingsType: v.optional(v.string()),
  /** Only with `includeStorage`. */
  storageTotal: v.optional(v.number()),
  /** Only with `includeStorage`. */
  durationTotal: v.optional(v.number()),
  /** What to create it with. Only in a template. */
  parameters: v.optional(v.string()),
  /** Only in a template. */
  selected: v.optional(v.boolean()),
  Setting: v.optional(v.array(preferenceSchema)),
  /** Only with `includeGrabs`. */
  MediaGrabOperation: v.optional(v.array(grabOperationSchema))
});

export interface Subscription extends v.InferOutput<
  typeof _subscriptionSchema
> {}

/** Something that's recorded whenever it's on. */
export const subscriptionSchema = schema<Subscription>(_subscriptionSchema);

const _subscriptionsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MediaSubscription: v.optional(v.array(subscriptionSchema))
  })
});

export interface Subscriptions extends v.InferOutput<
  typeof _subscriptionsSchema
> {}

export const subscriptionsSchema = schema<Subscriptions>(_subscriptionsSchema);

const _subscriptionTemplateSchema = v.object({
  MediaSubscription: v.optional(v.array(subscriptionSchema))
});

export interface SubscriptionTemplate extends v.InferOutput<
  typeof _subscriptionTemplateSchema
> {}

export const subscriptionTemplateSchema = schema<SubscriptionTemplate>(
  _subscriptionTemplateSchema
);

const _subscriptionTemplatesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    SubscriptionTemplate: v.optional(v.array(subscriptionTemplateSchema))
  })
});

export interface SubscriptionTemplates extends v.InferOutput<
  typeof _subscriptionTemplatesSchema
> {}

export const subscriptionTemplatesSchema = schema<SubscriptionTemplates>(
  _subscriptionTemplatesSchema
);
