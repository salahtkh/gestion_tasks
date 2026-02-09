import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Department } from './department.entity';
import { DepartmentService } from './department.service';
import { CreateDepartmentDto } from './department.dto';

@Crud({
  model: { type: Department },
  dto: {
    create: CreateDepartmentDto,
    update: CreateDepartmentDto, 
    replace: CreateDepartmentDto,
  },
})
@Controller('departments')
export class DepartmentController {
  constructor(public service: DepartmentService) {}
}
