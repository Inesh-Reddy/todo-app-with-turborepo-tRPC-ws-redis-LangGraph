import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type todoDocument = HydratedDocument<TodoMongooseSchema>;
export type userDocument = HydratedDocument<UserMongooseSchema>;

@Schema()
export class TodoMongooseSchema {
  @Prop()
  status: 'InProgress' | 'Completed' | 'Not-Started';
  @Prop()
  title: string;
  @Prop()
  description: string;
  @Prop()
  priority: string;
}

@Schema()
export class UserMongooseSchema {
  @Prop()
  id: string;
  @Prop()
  name: string;
  @Prop()
  email: string;
}

export const Todo = SchemaFactory.createForClass(TodoMongooseSchema);
export const User = SchemaFactory.createForClass(UserMongooseSchema);
