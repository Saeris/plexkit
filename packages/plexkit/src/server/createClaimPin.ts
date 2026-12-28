import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { ClaimPin } from "./types/ClaimPin.js";

/**
 * ### [Get a PIN to claim a server with](https://developer.plex.tv/pms/#tag/General/operation/myPlexGetPin)
 *
 * **POST** `/myplex/pin`
 *
 * Only for the admin of the server.
 *
 * For a server that nobody has claimed yet. Its owner types the PIN in at plex.tv. Answers `503` until plex.tv has come up with one, and for good if the server's `EnablePinAuth` setting is off.
 */
export const createClaimPin: Fetcher<null, ClaimPin> = async (options) =>
  request(`server`, `/myplex/pin`, { method: `POST` }, options);
