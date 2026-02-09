import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Role } from './role.entity';
export declare class RoleService extends TypeOrmCrudService<Role> {
    private readonly roleRepository;
    constructor(roleRepository: Repository<Role>);
}
