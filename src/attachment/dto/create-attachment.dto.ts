import { IsString, IsNotEmpty, IsNumber, IsUrl } from 'class-validator';

export class CreateAttachmentDto {
  @IsString()
  @IsNotEmpty()
  filename: string;

  @IsString()
  @IsNotEmpty()
  mimetype: string;

  @IsNumber()
  @IsNotEmpty()
  size: number;

  @IsString()
  @IsNotEmpty()
  @IsUrl()
  url: string;

  @IsNumber()
  @IsNotEmpty()
  taskId: number;
}
