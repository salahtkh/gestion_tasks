import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { TaskStatus } from '../task-status/task-status.entity';
import { Priority } from '../priority/priority.entity';
import { Category } from '../category/category.entity';
import { Comment } from '../comment/comment.entity';
import { Attachment } from '../attachment/attachment.entity';
import { TimeLog } from '../time-log/time-log.entity';
import { Notification } from '../notification/notification.entity';
import { Project } from '../project/project.entity'; // Import Project entity

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Project, project => project.tasks, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @Column({ nullable: true })
  projectId: number;

  @ManyToOne(() => TaskStatus, taskStatus => taskStatus.tasks, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'taskStatusId' })
  status: TaskStatus;

  @Column({ nullable: true })
  taskStatusId: number;

  @ManyToOne(() => Priority, priority => priority.tasks, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'priorityId' })
  priority: Priority;

  @Column({ nullable: true })
  priorityId: number;

  @ManyToOne(() => Category, category => category.tasks, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column({ nullable: true })
  categoryId: number;

  @OneToMany(() => Comment, comment => comment.task)
  comments: Comment[];

  @OneToMany(() => Attachment, attachment => attachment.task)
  attachments: Attachment[];

  @OneToMany(() => TimeLog, timeLog => timeLog.task)
  timeLogs: TimeLog[];

  @OneToMany(() => Notification, notification => notification.task)
  notifications: Notification[];
}
