import { Task } from '../task/task.entity';
export declare class TaskStatus {
    id: number;
    name: string;
    isActive: boolean;
    tasks: Task[];
}
