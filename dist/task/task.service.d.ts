import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
export declare class TaskService extends TypeOrmCrudService<Task> {
    private readonly taskRepository;
    constructor(taskRepository: Repository<Task>);
}
