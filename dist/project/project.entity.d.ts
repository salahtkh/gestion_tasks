import { Task } from '../task/task.entity';
export declare class Project {
    id: number;
    name: string;
    date_Debut: string;
    date_Fin?: string;
    isActive: boolean;
    tasks: Task[];
}
