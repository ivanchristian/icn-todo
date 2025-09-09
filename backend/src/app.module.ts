import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import config from './config';
import { User } from './entities/user.entity';
import { Todo } from './entities/todo.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TodosModule } from './todos/todos.module';
import { SuggestionsModule } from './suggestions/suggestions.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [config] }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        host: cfg.get('app.db.host'),
        port: cfg.get('app.db.port'),
        username: cfg.get('app.db.user'),
        password: cfg.get('app.db.pass'),
        database: cfg.get('app.db.name'),
        synchronize: true,
        entities: [User, Todo],
      }),
    }),
    AuthModule,
    UsersModule,
    TodosModule,
    SuggestionsModule,
  ],
})
export class AppModule {}
