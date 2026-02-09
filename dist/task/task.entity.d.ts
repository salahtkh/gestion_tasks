import { TaskStatus } from '../task-status/task-status.entity';
import { Priority } from '../priority/priority.entity';
import { Category } from '../category/category.entity';
import { Comment } from '../comment/comment.entity';
import { Attachment } from '../attachment/attachment.entity';
import { TimeLog } from '../time-log/time-log.entity';
import { Notification } from '../notification/notification.entity';
import { Project } from '../project/project.entity';
export declare class Task {
    id: number;
    title: string;
    description: string;
    isActive: boolean;
    project: Project;
    projectId: number;
    status: TaskStatus;
    taskStatusId: number;
    priority: Priority;
    priorityId: number;
    category: Category;
    categoryId: number;
    comments: Comment[];
    attachments: Attachment[];
    timeLogs: TimeLog[];
    notifications: Notification[];
}
