import { Controller, UseGuards } from '@nestjs/common';
import { Crud, CrudController } from '@dataui/crud';
import { Employee } from './employee.entity';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './employee.dto';
import { UpdateEmployeeDto } from './employee-update.dto';
import { ReplaceEmployeeDto } from './dto/replace-employee.dto';

@Crud({
  model: {
    type: Employee,
  },
  dto: {
    create: CreateEmployeeDto,
    update: UpdateEmployeeDto,
    replace: ReplaceEmployeeDto
  },
  routes: {},
})
@Controller('employees')
export class EmployeeController implements CrudController<Employee> {
  constructor(public service: EmployeeService) {}
}

