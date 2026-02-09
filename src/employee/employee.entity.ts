import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany, JoinTable, ManyToOne } from 'typeorm';
import { Role } from '../role/role.entity';
import { Comment } from '../comment/comment.entity';
import { TimeLog } from '../time-log/time-log.entity';
import { Notification } from '../notification/notification.entity';
import { Department } from '../department/department.entity'; // Import Department entity

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: true })
  isActive: boolean;

  @ManyToOne(() => Department, department => department.employees)
  department: Department;

  @ManyToMany(() => Role, role => role.employees)
  @JoinTable({
    name: 'employee_roles',
    joinColumn: { name: 'employeeId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'roleId', referencedColumnName: 'id' },
  })
  roles: Role[];

  @OneToMany(() => Comment, comment => comment.employee)
  comments: Comment[];

  @OneToMany(() => TimeLog, timeLog => timeLog.employee)
  timeLogs: TimeLog[];

  @OneToMany(() => Notification, notification => notification.employee)
  notifications: Notification[];
}

