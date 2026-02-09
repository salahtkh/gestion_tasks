import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Notification } from './notification.entity';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';

@Crud({
  model: {
    type: Notification,
  },
  dto: {
    create: CreateNotificationDto,
    update: UpdateNotificationDto,
    replace: CreateNotificationDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('notifications')
export class NotificationController {
  constructor(public service: NotificationService) {}
}
