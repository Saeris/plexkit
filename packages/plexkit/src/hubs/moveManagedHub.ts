import * as v from "valibot";
import type { ManagedHubs } from "./types/ManagedHub.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const moveManagedHubSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Of the `ManagedHub`. */
  identifier: v.string(),
  /** The one to put it after. It goes first if there's none. */
  after: v.exactOptional(v.string())
});

/**
 * ### [Put a row somewhere else](https://developer.plex.tv/pms/#tag/Hubs/operation/hubsSectionsSectionManagePutMove)
 *
 * **PUT** `/hubs/sections/{sectionId}/manage/move`
 *
 * Only for the admin of the server.
 */
export const moveManagedHub: Fetcher<
  typeof moveManagedHubSchema,
  ManagedHubs
> = async ({ sectionId, identifier, after }, options) =>
  request(
    `server`,
    `/hubs/sections/${toSegment(sectionId)}/manage/move`,
    { method: `PUT`, params: { identifier, after } },
    options
  );
