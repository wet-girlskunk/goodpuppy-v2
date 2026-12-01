
import { z } from "zod";
import { containsBadWord } from "./badwords";

export const soulkiller = z.string()
  .trim()
  .min(2, "min 2 characters")
  .max(40, "max 40 characters")
  .regex(
    /^[\p{L}\p{N} _'-]+$/u,
    "unsupported characters"
  )
  .refine(
    name => !containsBadWord(name),
    "stupid choose a good name"
  );

export type DisplayName = z.infer<typeof soulkiller>;
