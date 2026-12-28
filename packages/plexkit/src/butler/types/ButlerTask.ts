import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _butlerTaskSchema = v.object({
  /** What to start or stop it with. */
  name: v.string(),
  title: v.optional(v.string()),
  description: v.optional(v.string()),
  /** Every how many days it's done. */
  interval: v.optional(v.number()),
  enabled: v.optional(v.boolean()),
  scheduleRandomized: v.optional(v.boolean())
});

export interface ButlerTask extends v.InferOutput<typeof _butlerTaskSchema> {}

/** A chore that the server does at night. */
export const butlerTaskSchema = schema<ButlerTask>(_butlerTaskSchema);

const _butlerTasksSchema = v.object({
  ButlerTasks: v.object({
    ButlerTask: v.optional(v.array(butlerTaskSchema))
  })
});

export interface ButlerTasks extends v.InferOutput<typeof _butlerTasksSchema> {}

export const butlerTasksSchema = schema<ButlerTasks>(_butlerTasksSchema);
