import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { TimeLog } from './time-log.entity';
import { TimeLogService } from './time-log.service';
import { CreateTimeLogDto } from './dto/create-time-log.dto';
import { UpdateTimeLogDto } from './dto/update-time-log.dto';

@Crud({
  model: {
    type: TimeLog,
  },
  dto: {
    create: CreateTimeLogDto,
    update: UpdateTimeLogDto,
    replace: CreateTimeLogDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('time-logs')
export class TimeLogController {
  constructor(public service: TimeLogService) {}
}
