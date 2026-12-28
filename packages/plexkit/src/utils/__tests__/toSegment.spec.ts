import { describe, expect, it } from "vite-plus/test";
import { http, HttpResponse } from "msw";
import { createSession, mockNetwork, SERVER } from "#mocks";
import { deleteCollection } from "../../collections/deleteCollection.js";
import { deleteMetadata } from "../../metadata/deleteMetadata.js";
import { toSegment } from "../toSegment.js";

describe(`toSegment`, () => {
  const network = mockNetwork();

  it.each([``, `.`, `..`])(
    `refuses "%s", with which a request to delete something would delete something else`,
    async (id) => {
      let sent = 0;
      network.use(
        http.all(`${SERVER}/*`, () => {
          sent++;
          return new HttpResponse(null);
        })
      );
      const options = { session: createSession() };

      await expect(deleteMetadata({ ratingKey: id }, options)).rejects.toThrow(
        `An id can't be`
      );
      await expect(
        deleteCollection({ sectionId: `1`, collectionId: id }, options)
      ).rejects.toThrow(`An id can't be`);
      expect(sent).toBe(0);
    }
  );

  it(`refuses a list with nothing in it, or with an empty id among others`, () => {
    expect(() => toSegment([])).toThrow(`An id can't be`);
    expect(() => toSegment([`1`, ``])).toThrow(`An id can't be`);
  });

  it(`keeps an id in one part of the path, whatever is in it`, () => {
    expect(toSegment([`../1?a=b#c`, 2])).toBe(`..%2F1%3Fa%3Db%23c,2`);
  });
});
