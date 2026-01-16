// tasks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { User } from '../auth/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>
  ) { }

  async findAll(userId: number): Promise<Task[]> {
    return this.taskRepository.find({ where: { user: { id: userId } } });
  }

  async create(title: string, userId: number): Promise<Task> {
    const task = this.taskRepository.create({ title, completed: false, user: { id: userId } });
    return this.taskRepository.save(task);
  }

  async update(id: number, updateTaskDto: Partial<Task>, userId: number): Promise<Task> {
    const task = await this.taskRepository.findOne({ where: { id, user: { id: userId } } });
    if (!task) throw new NotFoundException('Task not found');

    Object.assign(task, updateTaskDto);
    return this.taskRepository.save(task);
  }

  async remove(id: number, userId: number): Promise<void> {
    const task = await this.taskRepository.findOne({ where: { id, user: { id: userId } } });
    if (!task) throw new NotFoundException('Task not found');
    await this.taskRepository.remove(task);
  }
}
