import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openTranscodedImageSchema = v.object({
  /** The `thumb`, `art` or so of an item, or an address on the web. Don't put a token in it. The server doesn't need one for its own pictures. */
  url: v.string(),
  width: v.exactOptional(v.pipe(v.number(), v.integer())),
  height: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** Whether the picture may be larger than that on one side, to fill all of it. */
  minSize: v.exactOptional(v.boolean()),
  /** Whether a small picture may be made larger. */
  upscale: v.exactOptional(v.boolean()),
  format: v.exactOptional(v.picklist([`jpg`, `jpeg`, `png`, `ppm`])),
  /** Up to 100. `-1` is the best there is. */
  quality: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** The color behind a picture that one can see through. */
  background: v.exactOptional(v.string()),
  /** Whether to turn a photo the right way up. On unless it's turned off. */
  rotate: v.exactOptional(v.boolean()),
  blur: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** In percent. */
  saturation: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** In percent. */
  opacity: v.exactOptional(v.pipe(v.number(), v.integer())),
  /** A color to mix in. */
  blendColor: v.exactOptional(v.string()),
  /** How much of the colors to keep: `0` for 4:1:1, `1` for 4:2:0, `2` for 4:2:2 and `3` for 4:4:4. */
  chromaSubsampling: v.exactOptional(v.picklist([0, 1, 2, 3]))
});

/**
 * ### [Read a picture in another size or format](https://developer.plex.tv/pms/#tag/Transcoder/operation/imageTranscode)
 *
 * **GET** `/photo/:/transcode`
 *
 * Use it for posters and covers, which are often a lot larger than what's shown.
 */
export const openTranscodedImage: Fetcher<
  typeof openTranscodedImageSchema,
  Response
> = async (
  {
    url,
    width,
    height,
    minSize,
    upscale,
    format,
    quality,
    background,
    rotate,
    blur,
    saturation,
    opacity,
    blendColor,
    chromaSubsampling
  },
  options
) =>
  open(
    `server`,
    `/photo/:/transcode`,
    {
      params: {
        url,
        width,
        height,
        minSize,
        upscale,
        format,
        quality,
        background,
        rotate,
        blur,
        saturation,
        opacity,
        blendColor,
        chromaSubsampling
      },
      headers: { Accept: "*/*" }
    },
    options
  );
