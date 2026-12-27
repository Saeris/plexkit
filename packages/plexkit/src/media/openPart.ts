import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

/** Bytes to begin and end with, counting from 0 and including both. */
export const byteRangeSchema = v.object({
  from: v.pipe(v.number(), v.integer(), v.minValue(0)),
  to: v.exactOptional(v.pipe(v.number(), v.integer(), v.minValue(0)))
});

export const openPartSchema = v.object({
  /** The `key` of a `Part`. */
  key: v.string(),
  /** Say that the whole file is wanted rather than played. The owner can turn that off for everyone else, and it's a `403` then. */
  download: v.exactOptional(v.boolean()),
  range: v.exactOptional(byteRangeSchema)
});

/**
 * ### [Read a file](https://developer.plex.tv/pms/#tag/Library/operation/libraryGetPartsPartChangestampFilename)
 *
 * **GET** `/library/parts/{partId}/{changestamp}/{filename}`
 *
 * Resolves as soon as it begins, with the `Response` to read the file from. It's the file as it is, not converted.
 */
export const openPart: Fetcher<typeof openPartSchema, Response> = async (
  { key, download, range },
  options
) =>
  open(
    `server`,
    key,
    {
      // Left out rather than turned off, as Plex only describes what it does when it's there
      params: { download: download === true ? true : undefined },
      headers: {
        Accept: `*/*`,
        ...(range ? { Range: `bytes=${range.from}-${range.to ?? ``}` } : {})
      }
    },
    options
  );
