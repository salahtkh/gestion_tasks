import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsNumber()
  @IsNotEmpty()
  employeeId: number;

  @IsNumber()
  @IsOptional()
  taskId?: number;

  @IsNumber()
  @IsOptional()
  relatedEntityId?: number;

  @IsString()
  @IsOptional()
  relatedEntityType?: string;
}
