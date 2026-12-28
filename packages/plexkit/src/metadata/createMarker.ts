import * as v from "valibot";
import type { Marker } from "./types/Marker.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import { toDeepParams } from "../utils/toDeepParams.js";
import { toSegment } from "../utils/toSegment.js";
import { valuesSchema } from "../validations/values.js";

export const createMarkerSchema = v.object({
  ratingKey: v.string(),
  /** Which kind of marker. Plex wants a number here, and doesn't say which is which. */
  type: v.pipe(v.number(), v.integer()),
  /** In milliseconds. */
  startTimeOffset: v.pipe(v.number(), v.integer()),
  endTimeOffset: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Such as its `title`. */
  attributes: v.exactOptional(valuesSchema)
});

/**
 * ### [Put a bookmark in an item](https://developer.plex.tv/pms/#tag/Library/operation/libraryMetadataPostMarker)
 *
 * **POST** `/library/metadata/{ratingKey}/marker`
 *
 * For whoever's asking, and not for everyone.
 */
export const createMarker: Fetcher<typeof createMarkerSchema, Marker> = async (
  { ratingKey, type, startTimeOffset, endTimeOffset, attributes },
  options
) =>
  request(
    `server`,
    `/library/metadata/${toSegment(ratingKey)}/marker`,
    {
      method: `POST`,
      params: {
        ...toDeepParams(`attributes`, attributes),
        type,
        startTimeOffset,
        endTimeOffset
      }
    },
    options
  );
