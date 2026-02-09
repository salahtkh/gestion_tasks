import { Employee } from '../employee/employee.entity';
import { Task } from '../task/task.entity';
export declare class Notification {
    id: number;
    message: string;
    isActive: boolean;
    employee: Employee;
    task: Task;
}
