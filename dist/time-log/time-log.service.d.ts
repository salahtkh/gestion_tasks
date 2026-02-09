import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { TimeLog } from './time-log.entity';
export declare class TimeLogService extends TypeOrmCrudService<TimeLog> {
    private readonly timeLogRepository;
    constructor(timeLogRepository: Repository<TimeLog>);
}
