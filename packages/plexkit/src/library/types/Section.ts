import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _sectionSchema = v.object({
  /** What to ask for its contents with. */
  key: v.string(),
  title: v.string(),
  /** What's in it. `artist` is music, `show` is TV. */
  type: v.string(),
  uuid: v.optional(v.string()),
  /** When something in it last changed, in seconds, for telling whether to read it again. */
  contentChangedAt: v.optional(v.number()),
  scannedAt: v.optional(v.number())
});

export interface Section extends v.InferOutput<typeof _sectionSchema> {}

/** One of the libraries of a server. */
export const sectionSchema = schema<Section>(_sectionSchema);

const _sectionsSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    /** It isn't there at all when there are none. */
    Directory: v.optional(v.array(sectionSchema))
  })
});

export interface Sections extends v.InferOutput<typeof _sectionsSchema> {}

export const sectionsSchema = schema<Sections>(_sectionsSchema);
