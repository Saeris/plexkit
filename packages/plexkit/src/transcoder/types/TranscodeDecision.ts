import * as v from "valibot";
import {
  metadataItemEntries,
  metadataMediaEntries,
  metadataPartEntries,
  metadataStreamEntries
} from "../../metadata/types/MetadataItem.js";
import { schema } from "../../validations/schema.js";

const _decisionStreamSchema = v.object({
  ...metadataStreamEntries,
  /** `copy`, `transcode`, `burn`, `unavailable`, `ignore` or `none`. */
  decision: v.optional(v.string()),
  location: v.optional(v.string())
});

export interface DecisionStream extends v.InferOutput<
  typeof _decisionStreamSchema
> {}

/** A stream, and what the server will do with it. */
export const decisionStreamSchema = schema<DecisionStream>(
  _decisionStreamSchema
);

const _decisionPartSchema = v.object({
  ...metadataPartEntries,
  /** `directplay`, `transcode` or `none`. */
  decision: v.optional(v.string()),
  selected: v.optional(v.boolean()),
  Stream: v.optional(v.array(decisionStreamSchema))
});

export interface DecisionPart extends v.InferOutput<
  typeof _decisionPartSchema
> {}

export const decisionPartSchema = schema<DecisionPart>(_decisionPartSchema);

const _decisionMediaSchema = v.object({
  ...metadataMediaEntries,
  abr: v.optional(v.boolean()),
  selected: v.optional(v.boolean()),
  resourceSession: v.optional(v.string()),
  Part: v.optional(v.array(decisionPartSchema))
});

export interface DecisionMedia extends v.InferOutput<
  typeof _decisionMediaSchema
> {}

export const decisionMediaSchema = schema<DecisionMedia>(_decisionMediaSchema);

const _decisionItemSchema = v.object({
  ...metadataItemEntries,
  Media: v.optional(v.array(decisionMediaSchema))
});

export interface DecisionItem extends v.InferOutput<
  typeof _decisionItemSchema
> {}

export const decisionItemSchema = schema<DecisionItem>(_decisionItemSchema);

const _transcodeDecisionSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    generalDecisionCode: v.optional(v.number()),
    generalDecisionText: v.optional(v.string()),
    directPlayDecisionCode: v.optional(v.number()),
    directPlayDecisionText: v.optional(v.string()),
    transcodeDecisionCode: v.optional(v.number()),
    transcodeDecisionText: v.optional(v.string()),
    mdeDecisionCode: v.optional(v.number()),
    mdeDecisionText: v.optional(v.string()),
    availableBandwidth: v.optional(v.number()),
    Metadata: v.optional(v.array(decisionItemSchema))
  })
});

export interface TranscodeDecision extends v.InferOutput<
  typeof _transcodeDecisionSchema
> {}

/** Whether something can be played, and how. Codes that begin with `1` are good, `2` is an error such as too little bandwidth, `3` is why it can't be sent as it is, and `4` is why it can't be converted. */
export const transcodeDecisionSchema = schema<TranscodeDecision>(
  _transcodeDecisionSchema
);
