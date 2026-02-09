import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Task } from '../task/task.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'date' })
  date_Debut: string;

  @Column({ type: 'date', nullable: true })
  date_Fin?: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Task, task => task.project)
  tasks: Task[];
}


