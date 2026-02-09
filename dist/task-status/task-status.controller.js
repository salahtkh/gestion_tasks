"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskStatusController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const task_status_entity_1 = require("./task-status.entity");
const task_status_service_1 = require("./task-status.service");
const create_task_status_dto_1 = require("./dto/create-task-status.dto");
const update_task_status_dto_1 = require("./dto/update-task-status.dto");
let TaskStatusController = class TaskStatusController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.TaskStatusController = TaskStatusController;
exports.TaskStatusController = TaskStatusController = __decorate([
    (0, crud_1.Crud)({
        model: {
            type: task_status_entity_1.TaskStatus,
        },
        dto: {
            create: create_task_status_dto_1.CreateTaskStatusDto,
            update: update_task_status_dto_1.UpdateTaskStatusDto,
            replace: create_task_status_dto_1.CreateTaskStatusDto,
        },
    }),
    (0, common_1.Controller)('task-status'),
    __metadata("design:paramtypes", [task_status_service_1.TaskStatusService])
], TaskStatusController);
//# sourceMappingURL=task-status.controller.js.map