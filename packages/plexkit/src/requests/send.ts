import type { RequestTarget } from "./PlexSession.js";
import { open, type RequestDetails, type RequestOptions } from "./request.js";

/** Send a request whose answer has nothing to say other than that it worked. A media server can have a page of HTML in it, so it's not read as JSON. */
export const send = async (
  target: RequestTarget,
  path: string,
  details?: RequestDetails,
  options?: RequestOptions
): Promise<void> => {
  const response = await open(target, path, details, options);
  // Lets go of the connection, which an unread body would hold on to
  await response.arrayBuffer();
};

/** Send a request that a media server goes on working on, and get the `uuid` of the activity that it's in. */
export const sendForActivity = async (
  target: RequestTarget,
  path: string,
  details?: RequestDetails,
  options?: RequestOptions
): Promise<string | null> => {
  const response = await open(target, path, details, options);
  await response.arrayBuffer();
  return response.headers.get(`X-Plex-Activity`);
};
