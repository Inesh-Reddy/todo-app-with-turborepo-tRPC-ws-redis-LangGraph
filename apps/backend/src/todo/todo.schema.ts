import { z } from 'zod';

export const TodoZodSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
});

export type Todo = z.infer<typeof TodoZodSchema>;
