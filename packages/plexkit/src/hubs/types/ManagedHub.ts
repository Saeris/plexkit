import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _managedHubSchema = v.object({
  identifier: v.optional(v.string()),
  title: v.optional(v.string()),
  /** Who sees it among the library's recommendations: `all`, `none`, `admin` or `shared`. */
  recommendationsVisibility: v.optional(v.string()),
  /** Who sees it on the home screen, in the same words. */
  homeVisibility: v.optional(v.string()),
  promotedToRecommended: v.optional(v.boolean()),
  promotedToOwnHome: v.optional(v.boolean()),
  promotedToSharedHome: v.optional(v.boolean())
});

export interface ManagedHub extends v.InferOutput<typeof _managedHubSchema> {}

/** A row of a library, and who gets to see it. */
export const managedHubSchema = schema<ManagedHub>(_managedHubSchema);

const _managedHubsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Hub: v.optional(v.array(managedHubSchema))
  })
});

export interface ManagedHubs extends v.InferOutput<typeof _managedHubsSchema> {}

export const managedHubsSchema = schema<ManagedHubs>(_managedHubsSchema);
