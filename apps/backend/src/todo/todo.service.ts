import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { todoDocument } from 'src/db/db.schema';
import { Todo } from './todo.schema';
import { Model } from 'mongoose';
import { TodollmService } from './todo.llmservice';

@Injectable()
export class TodoService {
  constructor(
    @Inject(TodollmService)
    @InjectModel('TodoMongooseSchema')
    private todoModel: Model<todoDocument>,
    private llm: TodollmService,
  ) {}

  async getAllTodos(): Promise<Todo[]> {
    console.log('hitting service ');
    try {
      const data = await this.todoModel.find();
      const result = data.map((todo) => ({
        id: todo._id.toString(),
        status: todo.status,
        description: todo.description,
        title: todo.title,
        priority: todo.priority,
      }));
      return result;
    } catch (error) {
      throw new Error(`error: ${error}`);
    }
  }

  async createTodo(input: Todo): Promise<Todo> {
    const { title, status } = input;
    const llmdata = this.llm.createDescription(title);
    const newTodo = {
      title: title,
      status: status,
      description: (await llmdata).description,
      priority: (await llmdata).priority,
    };
    console.log(`The OG: ${JSON.stringify(newTodo)}`);
    const data = await this.todoModel.create(newTodo);
    console.log(data);
    const result = {
      id: data._id.toString(),
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
    };
    return result;
  }

  async updateTodo(input: Todo): Promise<Todo> {
    console.log(`Insidde Update todo`);
    const { title, status } = input;
    const findData = await this.todoModel.findOne({ title: `${title}` });
    if (!findData) throw new Error('Todo not found');
    console.log(findData);
    const llmdata = this.llm.createDescription(title);
    console.log(llmdata);
    const newTodo = {
      title: title,
      status: status,
      description: (await llmdata).description,
      priority: (await llmdata).priority,
    };
    console.log(newTodo);
    const data = await this.todoModel.findByIdAndUpdate(
      findData?._id,
      newTodo,
      { new: true },
    );
    console.log(data);
    if (!data) throw new Error('Todo update failed');
    const result = {
      id: data?._id.toString(),
      title: data?.title,
      description: data?.description,
      status: data?.status,
      priority: data?.priority,
    };
    return result;
  }

  async deleteTodo(id: string): Promise<string> {
    const data = await this.todoModel.findByIdAndDelete({ _id: id });
    console.log(data);
    return `Todo with id: ${id} deleted successfully`;
  }
}
