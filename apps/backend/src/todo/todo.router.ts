import { Inject } from '@nestjs/common';
import { Input, Mutation, Query, Router } from 'nestjs-trpc';
import { TodoService } from './todo.service';
import { z } from 'zod';
import { Todo, TodoZodSchema } from './todo.schema';

@Router({ alias: 'todo' })
export class TodoRouter {
  constructor(@Inject(TodoService) private todoService: TodoService) {}
  @Query({
    output: z.array(TodoZodSchema),
  })
  async getTodos(): Promise<Todo[]> {
    console.log('Router hitting');
    try {
      const data = await this.todoService.getAllTodos();
      const result = z.array(TodoZodSchema).parse(data);
      return result;
    } catch (error) {
      throw new Error(`error: ${error}`);
    }
  }
  @Mutation({
    input: TodoZodSchema,
    output: TodoZodSchema,
  })
  createTodo(@Input() input: Todo): Promise<Todo> {
    console.log(input);
    return this.todoService.createTodo(input);
  }

  @Mutation({
    input: TodoZodSchema,
    output: TodoZodSchema,
  })
  updateTodo(@Input() input: Todo): Promise<Todo> {
    console.log(`input in controller: ${input}`);
    return this.todoService.updateTodo(input);
  }

  @Mutation({
    input: z.string(),
    output: z.string(),
  })
  deleteTodo(@Input() id: string): Promise<string> {
    return this.todoService.deleteTodo(id);
  }
}
