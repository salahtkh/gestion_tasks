import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Notification } from './notification.entity';
export declare class NotificationService extends TypeOrmCrudService<Notification> {
    private readonly notificationRepository;
    constructor(notificationRepository: Repository<Notification>);
}
