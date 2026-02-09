import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Employee } from '../employee/employee.entity';
import { Task } from '../task/task.entity';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Employee, employee => employee.comments, { onDelete: 'CASCADE' })
  employee: Employee;

  @ManyToOne(() => Task, task => task.comments, { onDelete: 'CASCADE' })
  task: Task;
}
