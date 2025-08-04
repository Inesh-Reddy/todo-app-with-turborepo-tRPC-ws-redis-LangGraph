import { Module } from '@nestjs/common';
import { TodoRouter } from './todo.router';
import { TodoService } from './todo.service';
import { DbModule } from 'src/db/db.module';
import { TodollmService } from './todo.llmservice';

@Module({
  imports: [DbModule],
  providers: [TodoRouter, TodoService, TodollmService],
})
export class TodoModule {}
