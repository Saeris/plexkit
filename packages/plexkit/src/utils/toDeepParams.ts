import type { RequestParams } from "../requests/addParams.js";
import { isObject } from "./isObject.js";

/** Query params for something with fields of its own, which Plex takes as `prefs[hidden]=1`. */
export const toDeepParams = (
  name: string,
  fields: Readonly<Record<string, unknown>> = {}
): RequestParams => {
  const params: RequestParams = {};
  for (const [key, value] of Object.entries(fields)) {
    const path = `${name}[${key}]`;
    if (isObject(value)) Object.assign(params, toDeepParams(path, value));
    else if (
      typeof value === `string` ||
      typeof value === `number` ||
      typeof value === `boolean`
    ) {
      params[path] = value;
    }
  }
  return params;
};
