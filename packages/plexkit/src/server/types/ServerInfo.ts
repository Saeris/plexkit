import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _serverInfoSchema = v.object({
  MediaContainer: v.object({
    friendlyName: v.optional(v.string()),
    machineIdentifier: v.string(),
    version: v.string(),
    /** Whether files can be deleted through the API at all. Only the admin's token can, and only while this is on. */
    allowMediaDeletion: v.optional(v.boolean())
  })
});

export interface ServerInfo extends v.InferOutput<typeof _serverInfoSchema> {}

export const serverInfoSchema = schema<ServerInfo>(_serverInfoSchema);
