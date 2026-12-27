import type { Fetcher } from "../requests/Fetcher.js";
import { request } from "../requests/request.js";
import type { ServerInfo } from "./types/ServerInfo.js";

/**
 * ### See what a server is called and what it allows
 *
 * **GET** `/`
 */
export const getServerInfo: Fetcher<null, ServerInfo> = async (options) =>
  request(`server`, `/`, undefined, options);
