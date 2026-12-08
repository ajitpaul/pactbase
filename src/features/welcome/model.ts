import { z } from "zod";

export const welcomeSchema = z.object({ name: z.string().trim().min(1) });
