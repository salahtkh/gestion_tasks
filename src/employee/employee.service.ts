import { Injectable} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';
@Injectable()
export class EmployeeService extends TypeOrmCrudService<Employee> {
  constructor(
    @InjectRepository(Employee)
    repo: Repository<Employee>,
  ) {
    super(repo);
  }
}




