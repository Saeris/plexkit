import * as v from "valibot";

/** The pictures of an item, and `theme`, which is its music. */
export const artworkElementSchema = v.picklist([
  `thumb`,
  `art`,
  `clearLogo`,
  `squareArt`,
  `banner`,
  `poster`,
  `theme`
]);

export type ArtworkElement = v.InferOutput<typeof artworkElementSchema>;
