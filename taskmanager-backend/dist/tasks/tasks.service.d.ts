import { Repository } from 'typeorm';
import { Task } from './task.entity';
export declare class TasksService {
    private readonly taskRepository;
    constructor(taskRepository: Repository<Task>);
    findAll(userId: number): Promise<Task[]>;
    create(title: string, userId: number): Promise<Task>;
    update(id: number, updateTaskDto: Partial<Task>, userId: number): Promise<Task>;
    remove(id: number, userId: number): Promise<void>;
}
