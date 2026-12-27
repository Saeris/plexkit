import { get } from "@plexkit/core";
import * as v from "valibot";

/**
 * Get library sections params schema
 */
export const GetLibrarySectionsParamsSchema = v.object({
  includeDetails: v.optional(v.boolean()),
});

export type GetLibrarySectionsParams = v.InferInput<typeof GetLibrarySectionsParamsSchema>;

/**
 * Library resource for managing Plex library sections
 */
export class Library {
  /**
   * Get all library sections
   */
  async getSections(params?: GetLibrarySectionsParams): Promise<LibrarySectionsResponse> {
    const queryParams = params ? GetLibrarySectionsParamsSchema.parse(params) : undefined;

    return get("/library/sections", queryParams, LibrarySectionsResponseSchema);
  }

  /**
   * Get a specific library section by ID
   */
  async getSection(sectionId: string): Promise<LibrarySectionsResponse> {
    return get(`/library/sections/${sectionId}`, undefined, LibrarySectionsResponseSchema);
  }

  /**
   * Refresh a library section
   */
  async refreshSection(sectionId: string): Promise<void> {
    await get(`/library/sections/${sectionId}/refresh`);
  }

  /**
   * Scan a library section for new content
   */
  async scanSection(sectionId: string): Promise<void> {
    await get(`/library/sections/${sectionId}/scan`);
  }
}
