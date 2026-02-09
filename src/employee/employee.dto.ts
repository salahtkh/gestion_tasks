import { IsNotEmpty, IsEmail, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';


class DepartmentRefDto {
  @IsNotEmpty()
  id: number;
}

export class CreateEmployeeDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @ValidateNested()
  @Type(() => DepartmentRefDto)
  department: DepartmentRefDto;
}

