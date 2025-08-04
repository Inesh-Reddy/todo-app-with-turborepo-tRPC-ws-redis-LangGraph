import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { TodoDocument, TodoMongooseSchema } from 'src/db/db.schema';
import { Todo } from './todo.schema';
import { Model } from 'mongoose';
import { TodollmService } from './todo.llmservice';

@Injectable()
export class TodoService {
  constructor(
    @InjectModel(TodoMongooseSchema.name)
    private todoModel: Model<TodoDocument>,
    private llm: TodollmService,
  ) {}

  async getAllTodos(): Promise<Todo[]> {
    try {
      const data = await this.todoModel.find().exec();
      const result = data.map((todo) => ({
        id: todo._id.toString(),
        status: todo.status,
        description: todo.description,
        title: todo.title,
        priority: todo.priority,
      }));
      return result;
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw new Error(`Error fetching todos: ${error}`);
    }
  }

  async createTodo(input: Todo): Promise<Todo> {
    try {
      const { title, status = 'Not-Started' } = input;

      const llmdata = await this.llm.createDescription(title);
      console.log('LLM data received:', llmdata);

      const newTodo = {
        title: title,
        status: status,
        description: llmdata.description,
        priority: llmdata.priority,
      };
      const data = await this.todoModel.create(newTodo);

      const result = {
        id: data._id.toString(),
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
      };

      return result;
    } catch (error) {
      console.error('Error creating todo:', error);
      throw new Error(`Error creating todo: ${error}`);
    }
  }

  async updateTodo(input: Todo): Promise<Todo> {
    try {
      console.log('Inside Update todo with input:', input);
      const { id, title, status } = input;

      let findData;
      if (id) {
        findData = await this.todoModel.findById(id).exec();
      } else if (title) {
        findData = await this.todoModel.findOne({ title: title }).exec();
      } else {
        throw new Error('Either id or title must be provided for update');
      }

      if (!findData) throw new Error('Todo not found');

      console.log('Found todo:', findData);

      const llmdata = await this.llm.createDescription(title);
      console.log('LLM data for update:', llmdata);

      const updateData = {
        title: title,
        status: status || findData.status,
        description: llmdata.description,
        priority: llmdata.priority,
      };

      console.log('Updating with data:', updateData);

      const data = await this.todoModel
        .findByIdAndUpdate(findData._id, updateData, { new: true })
        .exec();

      if (!data) throw new Error('Todo update failed');

      console.log('Updated todo:', data);

      const result = {
        id: data._id.toString(),
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
      };

      return result;
    } catch (error) {
      console.error('Error updating todo:', error);
      throw new Error(`Error updating todo: ${error}`);
    }
  }

  async deleteTodo(id: string): Promise<string> {
    try {
      console.log('Deleting todo with id:', id);
      const data = await this.todoModel.findByIdAndDelete(id).exec();

      if (!data) {
        throw new Error('Todo not found');
      }

      console.log('Deleted todo:', data);
      return `Todo with id: ${id} deleted successfully`;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw new Error(`Error deleting todo: ${error}`);
    }
  }
}
