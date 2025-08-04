import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import {
  TodoMongooseSchema,
  TodoSchema,
  UserMongooseSchema,
  UserSchema,
} from './db.schema';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri:
          configService.get<string>('MONGO_URL') ??
          'mongodb://localhost:27017/todoapp',
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([
      { name: TodoMongooseSchema.name, schema: TodoSchema },
      { name: UserMongooseSchema.name, schema: UserSchema },
    ]),
  ],
  providers: [],
  exports: [MongooseModule],
})
export class DbModule {}
