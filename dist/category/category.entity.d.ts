import { Task } from '../task/task.entity';
export declare class Category {
    id: number;
    name: string;
    isActive: boolean;
    tasks: Task[];
}
