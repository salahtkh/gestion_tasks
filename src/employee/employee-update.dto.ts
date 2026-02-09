import { IsOptional, IsEmail, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class DepartmentRefDto {
  @IsOptional()
  id?: number;
}

export class UpdateEmployeeDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => DepartmentRefDto)
  department?: DepartmentRefDto;
}
