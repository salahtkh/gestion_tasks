import { IsEmail, IsInt, IsNotEmpty } from 'class-validator';

export class ReplaceEmployeeDto {
  @IsNotEmpty()
  full_name: string;

  @IsEmail()
  email: string;

  @IsInt()
  departmentId: number;
}
