import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Employee } from '../employee/employee.entity';
import { Role } from '../role/role.entity'; // Import Role entity

@Entity('departments')
export class Department {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Employee, employee => employee.department)
  employees: Employee[];

  @OneToMany(() => Role, role => role.department)
  roles: Role[];
}
