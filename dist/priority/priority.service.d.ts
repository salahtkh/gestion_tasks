import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Priority } from './priority.entity';
export declare class PriorityService extends TypeOrmCrudService<Priority> {
    private readonly priorityRepository;
    constructor(priorityRepository: Repository<Priority>);
}
