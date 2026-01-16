import { User } from "src/auth/user.entity";
export declare class Task {
    id: number;
    title: string;
    completed: boolean;
    user: User;
}
