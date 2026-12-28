import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";

export const refreshSectionsSchema = v.object({
  /** Get titles, posters and the like again for everything, even for what hasn't changed. */
  force: v.exactOptional(v.boolean())
});

/**
 * ### [Look for new files in all libraries](https://developer.plex.tv/pms/#tag/Library/operation/libraryPostSectionsRefresh)
 *
 * **POST** `/library/sections/refresh`
 *
 * Only for the admin of the server.
 *
 * Answers `503` if there's a music library and the server isn't signed in.
 */
export const refreshSections: Fetcher<typeof refreshSectionsSchema> = async (
  { force },
  options
) =>
  send(
    `server`,
    `/library/sections/refresh`,
    { method: `POST`, params: { force } },
    options
  );
