import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";
import { filtersSchema } from "../validations/filters.js";
import { valuesSchema } from "../validations/values.js";

export const updateSectionItemsSchema = v.object({
  /** The `key` of a `Section`. */
  sectionId: v.string(),
  /** Which kind of item to change. See `MetadataType`. */
  type: v.pipe(v.number(), v.integer()),
  /** Which items to change, such as `{ id: [42, 43] }`. It has to be there, as leaving it out would change all of them. For that, say `{}`. */
  filters: filtersSchema,
  /** What to change, such as `{ "title.value": "New name", "title.locked": true }`. */
  fields: valuesSchema
});

/**
 * ### [Change many items at once](https://developer.plex.tv/pms/#tag/Library/operation/librarySectionPutAll)
 *
 * **PUT** `/library/sections/{sectionId}/all`
 *
 * **Destructive.** Replaces what was there before, for everyone. Giving albums or artists a title that another one has merges them, and so does giving the same title to more than one.
 *
 * `genre[0].tag.tag` adds a tag, and `genre[].tag.tag-` removes those in a list joined by commas. Plex's docs have more examples.
 */
export const updateSectionItems: Fetcher<
  typeof updateSectionItemsSchema
> = async ({ sectionId, type, filters, fields }, options) =>
  send(
    `server`,
    `/library/sections/${toSegment(sectionId)}/all`,
    { method: `PUT`, params: { ...filters, ...fields, type } },
    options
  );
