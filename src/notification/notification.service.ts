import { Injectable } from '@nestjs/common';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';
// Import DTOs, even if they are not directly used here after refactoring, they might be needed for method signatures if overriding
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';

@Injectable()
export class NotificationService extends TypeOrmCrudService<Notification> {
  constructor(@InjectRepository(Notification) private readonly notificationRepository: Repository<Notification>) {
    super(notificationRepository);
  }
}
