import { z } from 'zod';

export const TodoZodSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z
    .enum(['InProgress', 'Completed', 'Not-Started'])
    .optional()
    .default('Not-Started'),
  priority: z.string().optional(),
});

export type Todo = z.infer<typeof TodoZodSchema>;
