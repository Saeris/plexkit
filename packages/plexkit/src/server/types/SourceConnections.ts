import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _sourceConnectionSchema = v.object({
  uri: v.optional(v.string()),
  protocol: v.optional(v.string()),
  address: v.optional(v.string()),
  port: v.optional(v.number()),
  local: v.optional(v.boolean()),
  /** Whether it goes through a server of Plex, which is slow. */
  relay: v.optional(v.boolean())
});

export interface SourceConnection extends v.InferOutput<
  typeof _sourceConnectionSchema
> {}

export const sourceConnectionSchema = schema<SourceConnection>(
  _sourceConnectionSchema
);

const _sourceDeviceSchema = v.object({
  name: v.optional(v.string()),
  clientIdentifier: v.optional(v.string()),
  /** What to send to this one, and to nothing else. It's a key to someone's account, so don't log it. */
  accessToken: v.optional(v.string()),
  Connection: v.optional(v.array(sourceConnectionSchema))
});

export interface SourceDevice extends v.InferOutput<
  typeof _sourceDeviceSchema
> {}

/** Another server, and a token for it. */
export const sourceDeviceSchema = schema<SourceDevice>(_sourceDeviceSchema);

const _sourceConnectionsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Device: v.optional(sourceDeviceSchema)
  })
});

export interface SourceConnections extends v.InferOutput<
  typeof _sourceConnectionsSchema
> {}

export const sourceConnectionsSchema = schema<SourceConnections>(
  _sourceConnectionsSchema
);
