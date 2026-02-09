import { Employee } from '../employee/employee.entity';
import { Role } from '../role/role.entity';
export declare class Department {
    id: number;
    name: string;
    isActive: boolean;
    employees: Employee[];
    roles: Role[];
}
