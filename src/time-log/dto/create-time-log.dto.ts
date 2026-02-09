import { IsDateString, IsNotEmpty, IsOptional, IsNumber, IsString } from 'class-validator';

export class CreateTimeLogDto {
  @IsDateString()
  @IsNotEmpty()
  startTime: string;

  @IsDateString()
  @IsNotEmpty()
  endTime: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @IsNotEmpty()
  employeeId: number;

  @IsNumber()
  @IsNotEmpty()
  taskId: number;
}
