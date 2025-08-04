import { initTRPC } from "@trpc/server";
import { z } from "zod";

const t = initTRPC.create();
const publicProcedure = t.procedure;

const appRouter = t.router({
  todo: t.router({
    getTodos: publicProcedure.output(z.array(z.object({
      id: z.string().optional() || z.undefined().optional(),
      title: z.string(),
      description: z.string().optional(),
      status: z.enum(['InProgress', 'Completed', 'Not-Started']).optional(),
      // status: z.string(),
      priority: z.string().optional(),
    }))).query(async () => "PLACEHOLDER_DO_NOT_REMOVE" as any),
    createTodo: publicProcedure.input(z.object({
      id: z.string().optional() || z.undefined().optional(),
      title: z.string(),
      description: z.string().optional(),
      status: z.enum(['InProgress', 'Completed', 'Not-Started']).optional(),
      // status: z.string(),
      priority: z.string().optional(),
    })).output(z.object({
      id: z.string().optional() || z.undefined().optional(),
      title: z.string(),
      description: z.string().optional(),
      status: z.enum(['InProgress', 'Completed', 'Not-Started']).optional(),
      // status: z.string(),
      priority: z.string().optional(),
    })).mutation(async () => "PLACEHOLDER_DO_NOT_REMOVE" as any),
    updateTodo: publicProcedure.input(z.object({
      id: z.string().optional() || z.undefined().optional(),
      title: z.string(),
      description: z.string().optional(),
      status: z.enum(['InProgress', 'Completed', 'Not-Started']).optional(),
      // status: z.string(),
      priority: z.string().optional(),
    })).output(z.object({
      id: z.string().optional() || z.undefined().optional(),
      title: z.string(),
      description: z.string().optional(),
      status: z.enum(['InProgress', 'Completed', 'Not-Started']).optional(),
      // status: z.string(),
      priority: z.string().optional(),
    })).mutation(async () => "PLACEHOLDER_DO_NOT_REMOVE" as any),
    deleteTodo: publicProcedure.input(z.string()).output(z.string()).mutation(async () => "PLACEHOLDER_DO_NOT_REMOVE" as any)
  })
});
export type AppRouter = typeof appRouter;

