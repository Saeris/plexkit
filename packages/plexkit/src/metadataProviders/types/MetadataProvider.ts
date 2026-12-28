import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _supportedTypeSchema = v.object({
  /** See `MetadataType`. */
  type: v.optional(v.number())
});

export interface SupportedType extends v.InferOutput<
  typeof _supportedTypeSchema
> {}

export const supportedTypeSchema = schema<SupportedType>(_supportedTypeSchema);

const _metadataProviderSchema = v.object({
  id: v.optional(v.number()),
  identifier: v.optional(v.string()),
  title: v.optional(v.string()),
  uri: v.optional(v.string()),
  /** `primary` if it says what an item is, or `contributor` if it only adds to that. */
  agentType: v.optional(v.string()),
  online: v.optional(v.boolean()),
  MetadataType: v.optional(v.array(supportedTypeSchema))
});

export interface MetadataProvider extends v.InferOutput<
  typeof _metadataProviderSchema
> {}

/** Where a server gets titles, posters and the like from. Plex calls it a metadata agent provider. */
export const metadataProviderSchema = schema<MetadataProvider>(
  _metadataProviderSchema
);

const _metadataProvidersSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MetadataAgentProvider: v.optional(v.array(metadataProviderSchema))
  })
});

export interface MetadataProviders extends v.InferOutput<
  typeof _metadataProvidersSchema
> {}

export const metadataProvidersSchema = schema<MetadataProviders>(
  _metadataProvidersSchema
);

const _metadataProviderGroupItemSchema = v.object({
  id: v.optional(v.number()),
  metadataAgentProviderGroupId: v.optional(v.number()),
  metadataAgentProviderId: v.optional(v.number()),
  order: v.optional(v.number())
});

export interface MetadataProviderGroupItem extends v.InferOutput<
  typeof _metadataProviderGroupItemSchema
> {}

export const metadataProviderGroupItemSchema =
  schema<MetadataProviderGroupItem>(_metadataProviderGroupItemSchema);

const _metadataProviderGroupItemsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MetadataAgentProviderGroupItem: v.optional(
      v.array(metadataProviderGroupItemSchema)
    )
  })
});

export interface MetadataProviderGroupItems extends v.InferOutput<
  typeof _metadataProviderGroupItemsSchema
> {}

export const metadataProviderGroupItemsSchema =
  schema<MetadataProviderGroupItems>(_metadataProviderGroupItemsSchema);

const _metadataProviderGroupSchema = v.object({
  id: v.optional(v.number()),
  title: v.optional(v.string()),
  primaryIdentifier: v.optional(v.string()),
  MetadataAgentGroupItem: v.optional(v.array(metadataProviderGroupItemSchema))
});

export interface MetadataProviderGroup extends v.InferOutput<
  typeof _metadataProviderGroupSchema
> {}

/** Providers that a library uses together, in the order in which they're asked. */
export const metadataProviderGroupSchema = schema<MetadataProviderGroup>(
  _metadataProviderGroupSchema
);

const _metadataProviderGroupsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MetadataAgentProviderGroup: v.optional(v.array(metadataProviderGroupSchema))
  })
});

export interface MetadataProviderGroups extends v.InferOutput<
  typeof _metadataProviderGroupsSchema
> {}

export const metadataProviderGroupsSchema = schema<MetadataProviderGroups>(
  _metadataProviderGroupsSchema
);
