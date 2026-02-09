import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Employee } from '../employee/employee.entity';
import { Task } from '../task/task.entity';

@Entity('time_logs')
export class TimeLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'float', nullable: true })
  duration: number; // in hours

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Employee, employee => employee.timeLogs, { onDelete: 'CASCADE' })
  employee: Employee;

  @ManyToOne(() => Task, task => task.timeLogs, { onDelete: 'CASCADE' })
  task: Task;
}
