import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { TaskStatus } from './task-status.entity';
export declare class TaskStatusService extends TypeOrmCrudService<TaskStatus> {
    private readonly taskStatusRepository;
    constructor(taskStatusRepository: Repository<TaskStatus>);
}
