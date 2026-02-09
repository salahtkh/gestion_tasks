import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Priority } from './priority.entity';
import { PriorityService } from './priority.service';
import { CreatePriorityDto } from './dto/create-priority.dto';
import { UpdatePriorityDto } from './dto/update-priority.dto';

@Crud({
  model: {
    type: Priority,
  },
  dto: {
    create: CreatePriorityDto,
    update: UpdatePriorityDto,
    replace: CreatePriorityDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('priorities')
export class PriorityController {
  constructor(public service: PriorityService) {}
}