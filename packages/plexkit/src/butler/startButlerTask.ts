import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const startButlerTaskSchema = v.object({
  /** The `name` of a `ButlerTask`, such as `BackupDatabase`. */
  task: v.string()
});

/**
 * ### [Start one chore](https://developer.plex.tv/pms/#tag/Butler/operation/butlerPostTask)
 *
 * **POST** `/butler/{task}`
 *
 * Only for the admin of the server.
 *
 * Doesn't mind if it's running already.
 */
export const startButlerTask: Fetcher<typeof startButlerTaskSchema> = async (
  { task },
  options
) => send(`server`, `/butler/${toSegment(task)}`, { method: `POST` }, options);
