import { Task } from '../task/task.entity';
export declare class Attachment {
    id: number;
    url: string;
    isActive: boolean;
    task: Task;
}
