import { plex, type PlexSession } from "../requests/PlexSession.js";
import type { Pin } from "./types/Pin.js";

export interface AuthUrlOptions {
  /** Where Plex sends them once they're done. Without one, they stay there, which is for apps that open it in a window of its own. */
  readonly forwardUrl?: string;
  readonly session?: PlexSession;
}

/** The page of Plex where someone approves a sign-in. They see the name of your app there. */
export const authUrl = (
  { code }: Pick<Pin, "code">,
  { forwardUrl, session = plex }: AuthUrlOptions = {}
): string => {
  const { identifier, product } = session.client;
  const params = new URLSearchParams({
    clientID: identifier,
    code,
    "context[device][product]": product,
    ...(forwardUrl === undefined ? {} : { forwardUrl })
  });
  return `https://app.plex.tv/auth#?${params}`;
};
