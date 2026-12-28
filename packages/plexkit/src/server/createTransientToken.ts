import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { TransientToken } from "./types/TransientToken.js";

/**
 * ### [Get a token that runs out](https://developer.plex.tv/pms/#tag/General/operation/securityPostToken)
 *
 * **POST** `/security/token`
 *
 * It's meant for handing to a player, and has the same rights as the token that asks for it. So it's no way to give someone less than that. Plex calls this a delegation token.
 */
export const createTransientToken: Fetcher<null, TransientToken> = async (
  options
) =>
  request(
    `server`,
    `/security/token`,
    { method: `POST`, params: { type: `delegation`, scope: `all` } },
    options
  );
