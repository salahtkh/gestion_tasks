import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Task } from './task.entity';
import { TaskService } from './task.service';
import { CreateTaskDto } from './task.dto';

@Crud({
  model: {
    type: Task,
  },
  dto: {
    create: CreateTaskDto,
    update: CreateTaskDto,
    replace: CreateTaskDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('tasks')
export class TaskController {
  constructor(public service: TaskService) {}
}
