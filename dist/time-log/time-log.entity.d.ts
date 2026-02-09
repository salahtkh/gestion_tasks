import { Employee } from '../employee/employee.entity';
import { Task } from '../task/task.entity';
export declare class TimeLog {
    id: number;
    duration: number;
    isActive: boolean;
    employee: Employee;
    task: Task;
}
