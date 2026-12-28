import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _epgCountrySchema = v.object({
  key: v.optional(v.string()),
  type: v.optional(v.string()),
  title: v.optional(v.string()),
  /** Three letters. */
  code: v.optional(v.string()),
  language: v.optional(v.string()),
  languageTitle: v.optional(v.string()),
  /** What a postal code looks like there. */
  example: v.optional(v.string()),
  /** How to go on: `0` by region, `1` by postal code, and `2` with the only postal code there is, which is the `example`. */
  flavor: v.optional(v.number())
});

export interface EpgCountry extends v.InferOutput<typeof _epgCountrySchema> {}

/** A country that Plex has a TV guide for. */
export const epgCountrySchema = schema<EpgCountry>(_epgCountrySchema);

const _epgCountriesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Country: v.optional(v.array(epgCountrySchema))
  })
});

export interface EpgCountries extends v.InferOutput<
  typeof _epgCountriesSchema
> {}

export const epgCountriesSchema = schema<EpgCountries>(_epgCountriesSchema);

const _epgRegionSchema = v.object({
  key: v.optional(v.string()),
  type: v.optional(v.string()),
  title: v.optional(v.string()),
  national: v.optional(v.boolean())
});

export interface EpgRegion extends v.InferOutput<typeof _epgRegionSchema> {}

export const epgRegionSchema = schema<EpgRegion>(_epgRegionSchema);

const _epgRegionsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Country: v.optional(v.array(epgRegionSchema))
  })
});

export interface EpgRegions extends v.InferOutput<typeof _epgRegionsSchema> {}

export const epgRegionsSchema = schema<EpgRegions>(_epgRegionsSchema);

const _epgLanguageSchema = v.object({
  /** Three letters. */
  code: v.optional(v.string()),
  title: v.optional(v.string())
});

export interface EpgLanguage extends v.InferOutput<typeof _epgLanguageSchema> {}

export const epgLanguageSchema = schema<EpgLanguage>(_epgLanguageSchema);

const _epgLanguagesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Language: v.optional(v.array(epgLanguageSchema))
  })
});

export interface EpgLanguages extends v.InferOutput<
  typeof _epgLanguagesSchema
> {}

export const epgLanguagesSchema = schema<EpgLanguages>(_epgLanguagesSchema);
