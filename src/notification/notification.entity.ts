import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Employee } from '../employee/employee.entity';
import { Task } from '../task/task.entity';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  message: string;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Employee, employee => employee.notifications, { nullable: true, onDelete: 'SET NULL' })
  employee: Employee;

  @ManyToOne(() => Task, task => task.notifications, { nullable: true, onDelete: 'SET NULL' })
  task: Task;
}
