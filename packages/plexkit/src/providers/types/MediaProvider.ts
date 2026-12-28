import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _providerDirectorySchema = v.object({
  id: v.optional(v.string()),
  key: v.optional(v.string()),
  hubKey: v.optional(v.string()),
  title: v.optional(v.string()),
  type: v.optional(v.string())
});

export interface ProviderDirectory extends v.InferOutput<
  typeof _providerDirectorySchema
> {}

export const providerDirectorySchema = schema<ProviderDirectory>(
  _providerDirectorySchema
);

const _providerFeatureSchema = v.object({
  key: v.optional(v.string()),
  type: v.optional(v.string()),
  Directory: v.optional(v.array(providerDirectorySchema))
});

export interface ProviderFeature extends v.InferOutput<
  typeof _providerFeatureSchema
> {}

/** Something that a provider can do, and where. */
export const providerFeatureSchema = schema<ProviderFeature>(
  _providerFeatureSchema
);

const _mediaProviderSchema = v.object({
  id: v.optional(v.union([v.number(), v.string()])),
  identifier: v.optional(v.string()),
  title: v.optional(v.string()),
  /** Joined by commas. */
  types: v.optional(v.string()),
  /** `stream`, `download` or `livetv`, joined by commas. */
  protocols: v.optional(v.string()),
  Feature: v.optional(v.array(providerFeatureSchema))
});

export interface MediaProvider extends v.InferOutput<
  typeof _mediaProviderSchema
> {}

/** Where media comes from: the server's own libraries, live TV, or something on the internet. */
export const mediaProviderSchema = schema<MediaProvider>(_mediaProviderSchema);

const _mediaProvidersSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MediaProvider: v.optional(v.array(mediaProviderSchema)),
    title: v.optional(v.string()),
    types: v.optional(v.string()),
    protocols: v.optional(v.string()),
    Feature: v.optional(v.array(providerFeatureSchema))
  })
});

export interface MediaProviders extends v.InferOutput<
  typeof _mediaProvidersSchema
> {}

export const mediaProvidersSchema = schema<MediaProviders>(
  _mediaProvidersSchema
);
