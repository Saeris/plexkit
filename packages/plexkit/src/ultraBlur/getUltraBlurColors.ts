import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { UltraBlurColors } from "./types/UltraBlurColors.js";

export const getUltraBlurColorsSchema = v.object({
  /** The `thumb`, `art` or so of an item, or an address on the web. Don't put a token in it. */
  url: v.exactOptional(v.string())
});

/**
 * ### [Get the colors of a picture](https://developer.plex.tv/pms/#tag/UltraBlur/operation/ultraBlurGetColors)
 *
 * **GET** `/services/ultrablur/colors`
 *
 * For a background that goes with it.
 */
export const getUltraBlurColors: Fetcher<
  typeof getUltraBlurColorsSchema,
  UltraBlurColors
> = async ({ url }, options) =>
  request(`server`, `/services/ultrablur/colors`, { params: { url } }, options);
