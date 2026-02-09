import { CrudController } from '@dataui/crud';
import { Employee } from './employee.entity';
import { EmployeeService } from './employee.service';
export declare class EmployeeController implements CrudController<Employee> {
    service: EmployeeService;
    constructor(service: EmployeeService);
}
