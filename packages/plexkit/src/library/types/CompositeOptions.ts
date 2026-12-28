import * as v from "valibot";

const pixels = v.pipe(v.number(), v.integer(), v.minValue(0));

/** How to put pictures together into one. */
export const compositeOptionsSchema = v.object({
  /** How many pictures there are from top to bottom, which is 2 if it's not given. */
  rows: v.exactOptional(pixels),
  /** How many there are from left to right, which is 2 if it's not given. */
  cols: v.exactOptional(pixels),
  /** How wide all of it is, which is 512 if it's not given. */
  width: v.exactOptional(pixels),
  height: v.exactOptional(pixels),
  /** How wide the space between two pictures is. */
  border: v.exactOptional(pixels),
  /** Only the pictures of this kind of item. See `MetadataType`. */
  type: v.exactOptional(v.pipe(v.number(), v.integer())),
  format: v.exactOptional(v.picklist([`jpg`, `png`])),
  /** Which part of a picture to keep if it doesn't fit. */
  crop: v.exactOptional(v.picklist([`center`, `top`])),
  /** Whether to use a picture more than once if there aren't enough. */
  repeat: v.exactOptional(v.boolean()),
  /** Which pictures to use. */
  media: v.exactOptional(v.picklist([`thumb`, `art`, `banner`])),
  /** Such as `1a2b3c`. */
  backgroundColor: v.exactOptional(v.string())
});

export type CompositeOptions = v.InferOutput<typeof compositeOptionsSchema>;
