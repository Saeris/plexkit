import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _ultraBlurColorSchema = v.object({
  topLeft: v.optional(v.string()),
  topRight: v.optional(v.string()),
  bottomRight: v.optional(v.string()),
  bottomLeft: v.optional(v.string())
});

export interface UltraBlurColor extends v.InferOutput<
  typeof _ultraBlurColorSchema
> {}

/** The colors of the four corners of a picture, such as `44181b`. */
export const ultraBlurColorSchema = schema<UltraBlurColor>(
  _ultraBlurColorSchema
);

const _ultraBlurColorsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    UltraBlurColors: v.optional(v.array(ultraBlurColorSchema))
  })
});

export interface UltraBlurColors extends v.InferOutput<
  typeof _ultraBlurColorsSchema
> {}

export const ultraBlurColorsSchema = schema<UltraBlurColors>(
  _ultraBlurColorsSchema
);
