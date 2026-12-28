import * as v from "valibot";
import { compositeOptionsSchema } from "../library/types/CompositeOptions.js";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";
import { toSegment } from "../utils/toSegment.js";

export const openCollectionImageSchema = v.object({
  /** The `ratingKey` of the collection. */
  collectionId: v.string(),
  /** The `updatedAt` of the collection, so that a new picture isn't taken for the old one. */
  updatedAt: v.number(),
  composite: v.exactOptional(compositeOptionsSchema)
});

/**
 * ### [Read a picture that's put together from those in a collection](https://developer.plex.tv/pms/#tag/Content/operation/libraryCollectionCollectionGetComposite)
 *
 * **GET** `/library/collections/{collectionId}/composite/{updatedAt}`
 */
export const openCollectionImage: Fetcher<
  typeof openCollectionImageSchema,
  Response
> = async ({ collectionId, updatedAt, composite }, options) =>
  open(
    `server`,
    `/library/collections/${toSegment(collectionId)}/composite/${updatedAt}`,
    { params: { ...composite }, headers: { Accept: `*/*` } },
    options
  );
