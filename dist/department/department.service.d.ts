import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Department } from './department.entity';
export declare class DepartmentService extends TypeOrmCrudService<Department> {
    constructor(repo: Repository<Department>);
}
