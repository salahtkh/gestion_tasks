"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const employee_module_1 = require("./employee/employee.module");
const task_module_1 = require("./task/task.module");
const project_module_1 = require("./project/project.module");
const department_module_1 = require("./department/department.module");
const role_module_1 = require("./role/role.module");
const task_status_module_1 = require("./task-status/task-status.module");
const priority_module_1 = require("./priority/priority.module");
const category_module_1 = require("./category/category.module");
const comment_module_1 = require("./comment/comment.module");
const attachment_module_1 = require("./attachment/attachment.module");
const time_log_module_1 = require("./time-log/time-log.module");
const notification_module_1 = require("./notification/notification.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST'),
                    port: Number(config.get('DB_PORT')),
                    username: config.get('DB_USERNAME'),
                    password: config.get('DB_PASSWORD'),
                    database: config.get('DB_NAME'),
                    autoLoadEntities: true,
                    synchronize: config.get('DB_SYNCHRONIZE') === 'true',
                    logging: config.get('DB_LOGGING') === 'true',
                }),
            }),
            employee_module_1.EmployeeModule,
            task_module_1.TaskModule,
            project_module_1.ProjectModule,
            department_module_1.DepartmentModule,
            role_module_1.RoleModule,
            task_status_module_1.TaskStatusModule,
            priority_module_1.PriorityModule,
            category_module_1.CategoryModule,
            comment_module_1.CommentModule,
            attachment_module_1.AttachmentModule,
            time_log_module_1.TimeLogModule,
            notification_module_1.NotificationModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map