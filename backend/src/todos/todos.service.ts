import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from '../entities/todo.entity';
import { User } from '../entities/user.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo) private todosRepo: Repository<Todo>,
    @InjectRepository(User) private usersRepo: Repository<User>
  ) {}

  async findAll(userId: number) {
    return this.todosRepo.find({ where: { user: { id: userId } }, order: { createdAt: 'DESC' } });
  }

  async create(userId: number, dto: CreateTodoDto) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    const todo = this.todosRepo.create({ title: dto.title, ...(user && { user }) });
    return this.todosRepo.save(todo);
  }

  async update(userId: number, id: number, dto: UpdateTodoDto) {
    const todo = await this.todosRepo.findOne({ where: { id, user: { id: userId } } });
    if (!todo) throw new NotFoundException('Todo not found');
    Object.assign(todo, dto);
    return this.todosRepo.save(todo);
  }

  async remove(userId: number, id: number) {
    const todo = await this.todosRepo.findOne({ where: { id, user: { id: userId } } });
    if (!todo) throw new NotFoundException('Todo not found');
    await this.todosRepo.remove(todo);
    return { success: true };
  }
}
