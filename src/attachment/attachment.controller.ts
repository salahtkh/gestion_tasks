import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Attachment } from './attachment.entity';
import { AttachmentService } from './attachment.service';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { UpdateAttachmentDto } from './dto/update-attachment.dto';

@Crud({
  model: {
    type: Attachment,
  },
  dto: {
    create: CreateAttachmentDto,
    update: UpdateAttachmentDto,
    replace: CreateAttachmentDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('attachments')
export class AttachmentController {
  constructor(public service: AttachmentService) {}
}
