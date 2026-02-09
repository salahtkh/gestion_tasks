import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
//import { TaskDto } from './task.dto'; // Keep DTO import for type inference if needed for method overrides

@Injectable()
export class TaskService extends TypeOrmCrudService<Task> {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {
    super(taskRepository);
  }
}




