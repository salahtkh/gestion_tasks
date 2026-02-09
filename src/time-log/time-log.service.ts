import { Injectable } from '@nestjs/common';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TimeLog } from './time-log.entity';
// Import DTOs, even if they are not directly used here after refactoring, they might be needed for method signatures if overriding
import { CreateTimeLogDto } from './dto/create-time-log.dto';
import { UpdateTimeLogDto } from './dto/update-time-log.dto';

@Injectable()
export class TimeLogService extends TypeOrmCrudService<TimeLog> {
  constructor(@InjectRepository(TimeLog) private readonly timeLogRepository: Repository<TimeLog>) {
    super(timeLogRepository);
  }
}
