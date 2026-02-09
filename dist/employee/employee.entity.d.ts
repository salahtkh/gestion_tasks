import { Role } from '../role/role.entity';
import { Comment } from '../comment/comment.entity';
import { TimeLog } from '../time-log/time-log.entity';
import { Notification } from '../notification/notification.entity';
import { Department } from '../department/department.entity';
export declare class Employee {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
    department: Department;
    roles: Role[];
    comments: Comment[];
    timeLogs: TimeLog[];
    notifications: Notification[];
}
