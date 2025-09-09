import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { TodosService } from './todos.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@UseGuards(JwtAuthGuard)
@Controller('todos')
export class TodosController {
  constructor(private todos: TodosService) {}

  @Get()
  findAll(@Req() req: any) {
    return this.todos.findAll(req.user.userId);
  }

  @Post()
  create(@Req() req: any, @Body() dto: CreateTodoDto) {
    return this.todos.create(req.user.userId, dto);
  }

  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() dto: UpdateTodoDto) {
    return this.todos.update(req.user.userId, parseInt(id, 10), dto);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    return this.todos.remove(req.user.userId, parseInt(id, 10));
  }
}
