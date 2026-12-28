import * as v from "valibot";
import type { Marker } from "./types/Marker.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const updateMarkerSchema = v.object({
  ratingKey: v.string(),
  markerId: v.number(),
  /** Which kind of marker. Plex wants a number here, and doesn't say which is which. */
  type: v.pipe(v.number(), v.integer()),
  /** In milliseconds. */
  startTimeOffset: v.pipe(v.number(), v.integer()),
  endTimeOffset: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Such as its `title`. */
  attributes: v.exactOptional(valuesSchema)
});

/**
 * ### [Change a bookmark in an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPutMarkerMarker)
 *
 * **PUT** `/library/metadata/{ratingKey}/marker/{markerId}`
 */
export const updateMarker: Fetcher<typeof updateMarkerSchema, Marker> = async (
  { ratingKey, markerId, type, startTimeOffset, endTimeOffset, attributes },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/marker/${markerId}`,
    {
      method: `PUT`,
      params: {
        ...toDeepParams(`attributes`, attributes),
        type,
        startTimeOffset,
        endTimeOffset
      }
    },
    options
  );
