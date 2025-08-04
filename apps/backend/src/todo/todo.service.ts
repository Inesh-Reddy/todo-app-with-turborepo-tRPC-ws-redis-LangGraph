import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { todoDocument } from 'src/db/db.schema';
import { Todo } from './todo.schema';
import { Model } from 'mongoose';

@Injectable()
export class TodoService {
  constructor(
    @InjectModel('TodoMongooseSchema') private todoModel: Model<todoDocument>,
  ) {}

  async getAllTodos(): Promise<Todo[]> {
    const data = await this.todoModel.find();
    const result = data.map((item) => ({
      status: item.status,
      title: item.title,
      description: item.description,
      priority: item.priority,
    }));
    return result;
  }
}
