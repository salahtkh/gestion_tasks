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
exports.TaskController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const task_entity_1 = require("./task.entity");
const task_service_1 = require("./task.service");
const task_dto_1 = require("./task.dto");
let TaskController = class TaskController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.TaskController = TaskController;
exports.TaskController = TaskController = __decorate([
    (0, crud_1.Crud)({
        model: {
            type: task_entity_1.Task,
        },
        dto: {
            create: task_dto_1.CreateTaskDto,
            update: task_dto_1.CreateTaskDto,
            replace: task_dto_1.CreateTaskDto,
        },
    }),
    (0, common_1.Controller)('tasks'),
    __metadata("design:paramtypes", [task_service_1.TaskService])
], TaskController);
//# sourceMappingURL=task.controller.js.map