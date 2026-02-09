import { Injectable, NotFoundException } from '@nestjs/common';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Priority } from './priority.entity';
// Import DTOs, even if they are not directly used here after refactoring, they might be needed for method signatures if overriding
import { CreatePriorityDto } from './dto/create-priority.dto';
import { UpdatePriorityDto } from './dto/update-priority.dto';

@Injectable()
export class PriorityService extends TypeOrmCrudService<Priority> {
  constructor(@InjectRepository(Priority) private readonly priorityRepository: Repository<Priority>) {
    super(priorityRepository);
  }
}