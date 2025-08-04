import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type todoDocument = HydratedDocument<TodoMongooseSchema>;
export type userDocument = HydratedDocument<UserMongooseSchema>;
export type todoStatus = 'InProgress' | 'Completed' | 'Not-Started';
@Schema()
export class TodoMongooseSchema {
  @Prop({
    type: String,
    enum: ['InProgress', 'Completed', 'Not-Started'],
    default: 'Not-Started',
  })
  status: todoStatus;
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
