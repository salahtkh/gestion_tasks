import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { TaskStatus } from './task-status.entity';
import { TaskStatusService } from './task-status.service';
import { CreateTaskStatusDto } from './dto/create-task-status.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';

@Crud({
  model: {
    type: TaskStatus,
  },
  dto: {
    create: CreateTaskStatusDto,
    update: UpdateTaskStatusDto,
    replace: CreateTaskStatusDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('task-status')
export class TaskStatusController {
  constructor(public service: TaskStatusService) {}
}