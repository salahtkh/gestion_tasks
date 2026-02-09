import { Task } from '../task/task.entity';
export declare class Priority {
    id: number;
    name: string;
    isActive: boolean;
    tasks: Task[];
}
