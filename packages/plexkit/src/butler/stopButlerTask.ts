import * as v from "valibot";
import type { Fetcher } from "../requests/Fetcher.js";
import { send } from "../requests/send.js";
import { toSegment } from "../utils/toSegment.js";

export const stopButlerTaskSchema = v.object({
  /** The `name` of a `ButlerTask`. */
  task: v.string()
});

/**
 * ### [Stop one chore](https://developer.plex.tv/pms/#tag/Butler/operation/butlerDeleteTask)
 *
 * **DELETE** `/butler/{task}`
 *
 * Only for the admin of the server.
 */
export const stopButlerTask: Fetcher<typeof stopButlerTaskSchema> = async (
  { task },
  options
) =>
  send(`server`, `/butler/${toSegment(task)}`, { method: `DELETE` }, options);
