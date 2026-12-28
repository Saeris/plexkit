import * as v from "valibot";
import type { TopUsers } from "./types/TopUser.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const getTopUsersSchema = v.object({
  ratingKey: v.string()
});

/**
 * ### [See who has played an item the most](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataGetUsersTop)
 *
 * **GET** `/library/metadata/{ratingKey}/users/top`
 *
 * Only for the admin of the server.
 */
export const getTopUsers: Fetcher<typeof getTopUsersSchema, TopUsers> = async (
  { ratingKey },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/users/top`,
    undefined,
    options
  );
