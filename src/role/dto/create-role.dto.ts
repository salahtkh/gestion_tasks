import { IsString, IsNotEmpty, IsOptional, IsNumber, IsArray } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsNotEmpty()
  departmentId: number;

  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  employeeIds?: number[];
}
