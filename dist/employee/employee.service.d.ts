import { Repository } from 'typeorm';
import { Employee } from './employee.entity';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';
export declare class EmployeeService extends TypeOrmCrudService<Employee> {
    constructor(repo: Repository<Employee>);
}
