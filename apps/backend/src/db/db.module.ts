import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TodoMongooseSchema, UserMongooseSchema } from './db.schema';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URL') ?? '',
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([
      { name: TodoMongooseSchema.name, schema: TodoMongooseSchema },
      { name: UserMongooseSchema.name, schema: UserMongooseSchema },
    ]),
  ],
  providers: [],
  exports: [MongooseModule],
})
export class DbModule {}
