import { z } from 'zod';

export const TodoZodSchema = z.object({
  id: z.string().optional() || z.undefined().optional(),
  title: z.string(),
  description: z.string().optional(),
  status: z.enum(['InProgress', 'Completed', 'Not-Started']).optional(),
  // status: z.string(),
  priority: z.string().optional(),
});

export type Todo = z.infer<typeof TodoZodSchema>;
