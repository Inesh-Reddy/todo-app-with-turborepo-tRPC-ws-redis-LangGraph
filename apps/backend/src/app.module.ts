import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TRPCModule } from 'nestjs-trpc';
import { TodoModule } from './todo/todo.module';
import { DbModule } from './db/db.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TRPCModule.forRoot({
      autoSchemaFile: '../../../packages/trpc/src/server',
    }),
    TodoModule,
    DbModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
