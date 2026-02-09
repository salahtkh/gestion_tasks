import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Task } from '../task/task.entity';

@Entity('attachments')
export class Attachment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  url: string;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Task, task => task.attachments, { onDelete: 'CASCADE' })
  task: Task;
}
