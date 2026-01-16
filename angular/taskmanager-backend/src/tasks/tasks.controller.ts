import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { TasksService } from './tasks.service';
import { User } from 'src/auth/user.entity';
import { Task } from './task.entity';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private tasksService: TasksService) { }

  @Post()
  async create(@Body('title') title: string, @Req() req) {
    const userId = req.user.id; // ⚡ solo el id
    return this.tasksService.create(title, userId);
  }

  @Get()
  async findAll(@Req() req) {
    const userId = req.user.id;
    return this.tasksService.findAll(userId);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateTaskDto: Partial<Task>, @Req() req) {
    const userId = req.user.id;
    return this.tasksService.update(+id, updateTaskDto, userId);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req) {
    const userId = req.user.id;
    return this.tasksService.remove(+id, userId);
  }
}
