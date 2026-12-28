type Id = number | string;

/**
 * One part of a path, from an id or a list of them.
 *
 * An empty one, `.` and `..` are refused. A URL leaves those out or goes up a level, so a request to delete one thing would be a request to delete something else.
 */
export const toSegment = (id: Id | readonly Id[]): string => {
  const ids = (typeof id === `object` ? id : [id]).map(String);
  if (ids.length === 0 || ids.some((one) => /^\.{0,2}$/u.test(one))) {
    throw new Error(`An id can't be empty, "." or ".."`);
  }
  return ids.map(encodeURIComponent).join(`,`);
};
