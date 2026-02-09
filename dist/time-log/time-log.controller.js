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
exports.TimeLogController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const time_log_entity_1 = require("./time-log.entity");
const time_log_service_1 = require("./time-log.service");
const create_time_log_dto_1 = require("./dto/create-time-log.dto");
const update_time_log_dto_1 = require("./dto/update-time-log.dto");
let TimeLogController = class TimeLogController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.TimeLogController = TimeLogController;
exports.TimeLogController = TimeLogController = __decorate([
    (0, crud_1.Crud)({
        model: {
            type: time_log_entity_1.TimeLog,
        },
        dto: {
            create: create_time_log_dto_1.CreateTimeLogDto,
            update: update_time_log_dto_1.UpdateTimeLogDto,
            replace: create_time_log_dto_1.CreateTimeLogDto,
        },
    }),
    (0, common_1.Controller)('time-logs'),
    __metadata("design:paramtypes", [time_log_service_1.TimeLogService])
], TimeLogController);
//# sourceMappingURL=time-log.controller.js.map