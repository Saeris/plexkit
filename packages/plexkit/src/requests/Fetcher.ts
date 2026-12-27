import type { GenericSchema, InferOutput } from "valibot";
import type { RequestOptions } from "./request.js";

/** An operation. It takes what its input schema describes, if it has one, and then the {@link RequestOptions}. */
export type Fetcher<
  S extends GenericSchema | null = null,
  R = void
> = S extends null
  ? (options?: RequestOptions) => Promise<R>
  : (
      config: InferOutput<NonNullable<S>>,
      options?: RequestOptions
    ) => Promise<R>;
