import { Department } from '../department/department.entity';
import { Employee } from '../employee/employee.entity';
export declare class Role {
    id: number;
    name: string;
    isActive: boolean;
    department: Department;
    employees: Employee[];
}
