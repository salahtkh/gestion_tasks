import { Employee } from '../employee/employee.entity';
import { Task } from '../task/task.entity';
export declare class Comment {
    id: number;
    content: string;
    isActive: boolean;
    employee: Employee;
    task: Task;
}
