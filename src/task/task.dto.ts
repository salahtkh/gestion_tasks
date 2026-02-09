import { IsNotEmpty, IsInt, IsOptional, IsBoolean } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;  // هاد حقل boolean بحال entity

  @IsInt()
  employeeId: number;

  @IsInt()
  projectId: number;
}

