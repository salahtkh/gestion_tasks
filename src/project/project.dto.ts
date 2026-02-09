import { IsNotEmpty, IsDateString, IsOptional } from 'class-validator';

export class CreateProjectDto {
  @IsNotEmpty()
  name: string;

  @IsDateString({ strict: true })
  date_Debut: string; 

  @IsOptional()
  @IsDateString({ strict: true })
  date_Fin?: string; 
}
