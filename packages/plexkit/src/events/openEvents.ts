import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { open } from "../requests/request.js";

export const openEventsSchema = v.object({
  /** Which kinds of events to get, or with a `-` before the name, which not to. It's everything but `log` unless this says otherwise. */
  filters: v.exactOptional(v.array(v.string()))
});

/**
 * ### [Listen to what happens on a server](https://developer.plex.tv/pms/#tag/Events/operation/eventsourceGetSlash)
 *
 * **GET** `/:/eventsource/notifications`
 *
 * Resolves as soon as it begins, with a `Response` whose body goes on until the `signal` aborts it. It's in the format of server-sent events. The `EventSource` of a browser can't be used for it, as that can only send a token in the URL.
 */
export const openEvents: Fetcher<typeof openEventsSchema, Response> = async (
  { filters },
  options
) =>
  open(
    `server`,
    `/:/eventsource/notifications`,
    { params: { filters }, headers: { Accept: "text/event-stream" } },
    options
  );
