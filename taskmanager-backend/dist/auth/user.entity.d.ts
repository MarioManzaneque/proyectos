import { Task } from "src/tasks/task.entity";
export declare class User {
    id: number;
    email: string;
    name: string;
    password: string;
    role: 'USER' | 'ADMIN';
    tasks: Task[];
}
