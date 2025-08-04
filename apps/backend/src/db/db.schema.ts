import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TodoDocument = HydratedDocument<TodoMongooseSchema>;
export type UserDocument = HydratedDocument<UserMongooseSchema>;
export type TodoStatus = 'InProgress' | 'Completed' | 'Not-Started';

@Schema()
export class TodoMongooseSchema {
  @Prop({
    type: String,
    enum: ['InProgress', 'Completed', 'Not-Started'],
    default: 'Not-Started',
  })
  status: TodoStatus;

  @Prop({ required: true })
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

export const TodoSchema = SchemaFactory.createForClass(TodoMongooseSchema);
export const UserSchema = SchemaFactory.createForClass(UserMongooseSchema);
