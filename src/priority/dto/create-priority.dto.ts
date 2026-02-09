import { IsString, IsNotEmpty, IsOptional, IsNumber } from 'class-validator';

export class CreatePriorityDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  level: number;

  @IsString()
  @IsOptional()
  description?: string;
}