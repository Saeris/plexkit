import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openUltraBlurImageSchema = v.object({
  /** As `getUltraBlurColors` has them. */
  topLeft: v.exactOptional(v.string()),
  topRight: v.exactOptional(v.string()),
  bottomRight: v.exactOptional(v.string()),
  bottomLeft: v.exactOptional(v.string()),
  /** Up to 3840. */
  width: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Up to 2160. */
  height: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Add some noise, so that there are no stripes. It makes for a larger file. */
  noise: v.exactOptional(v.boolean())
});

/**
 * ### [Read a blurred background in given colors](https://developer.plex.tv/pms/#tag/UltraBlur/operation/ultraBlurGetImage)
 *
 * **GET** `/services/ultrablur/image`
 */
export const openUltraBlurImage: Fetcher<
  typeof openUltraBlurImageSchema,
  Response
> = async (
  { topLeft, topRight, bottomRight, bottomLeft, width, height, noise },
  options
) =>
  open(
    `server`,
    `/services/ultrablur/image`,
    {
      params: {
        topLeft,
        topRight,
        bottomRight,
        bottomLeft,
        width,
        height,
        noise
      },
      headers: { Accept: "*/*" }
    },
    options
  );
