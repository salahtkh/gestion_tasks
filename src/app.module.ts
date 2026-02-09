// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';

// import { EmployeeModule } from './employee/employee.module';
// import { TaskModule } from './task/task.module';
// import { ProjectModule } from './project/project.module';
// import { DepartmentModule } from './department/department.module';

// @Module({
//   imports: [
//     TypeOrmModule.forRoot({
//       type: 'postgres',
//       host: 'localhost',
//       port: 5432,
//       username: 'salah',
//       password: '123456',
//       database: 'employee_task_db',
//       autoLoadEntities: true,
//       synchronize: true, 
//     }),
//     EmployeeModule,
//     TaskModule,
//     ProjectModule,
//     DepartmentModule,
//   ],
// })
// export class AppModule {}


import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { EmployeeModule } from './employee/employee.module';
import { TaskModule } from './task/task.module';
import { ProjectModule } from './project/project.module';
import { DepartmentModule } from './department/department.module';
import { RoleModule } from './role/role.module';
import { TaskStatusModule } from './task-status/task-status.module';
import { PriorityModule } from './priority/priority.module';
import { CategoryModule } from './category/category.module';
import { CommentModule } from './comment/comment.module';
import { AttachmentModule } from './attachment/attachment.module';
import { TimeLogModule } from './time-log/time-log.module';
import { NotificationModule } from './notification/notification.module';
//import { KeycloakModule } from './keycloak/keycloak.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get<number>('DB_PORT')),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: config.get<string>('DB_SYNCHRONIZE') === 'true',
        logging: config.get<string>('DB_LOGGING') === 'true',
      }),
    }),

    EmployeeModule,
    TaskModule,
    ProjectModule,
    DepartmentModule,
    RoleModule,
    TaskStatusModule,
    PriorityModule,
    CategoryModule,
    CommentModule,
    AttachmentModule,
    TimeLogModule,
    NotificationModule,
   // KeycloakModule,

  ],  
})
export class AppModule {}
