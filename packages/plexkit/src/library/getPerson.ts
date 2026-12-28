import * as v from "valibot";
import type { LibraryTags } from "./types/LibraryTag.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getPersonSchema = v.object({
  /** The `id` or the `tagKey` of a `MetadataTag`. */
  personId: v.union([v.string(), v.number()])
});

/**
 * ### [See who someone in a film or show is](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetPeoplePerson)
 *
 * **GET** `/library/people/{personId}`
 */
export const getPerson: Fetcher<typeof getPersonSchema, LibraryTags> = async (
  { personId },
  options
) =>
  request(
    `server`,
    `/library/people/${toSegment(personId)}`,
    undefined,
    options
  );
