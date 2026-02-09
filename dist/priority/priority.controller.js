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
exports.PriorityController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const priority_entity_1 = require("./priority.entity");
const priority_service_1 = require("./priority.service");
const create_priority_dto_1 = require("./dto/create-priority.dto");
const update_priority_dto_1 = require("./dto/update-priority.dto");
let PriorityController = class PriorityController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.PriorityController = PriorityController;
exports.PriorityController = PriorityController = __decorate([
    (0, crud_1.Crud)({
        model: {
            type: priority_entity_1.Priority,
        },
        dto: {
            create: create_priority_dto_1.CreatePriorityDto,
            update: update_priority_dto_1.UpdatePriorityDto,
            replace: create_priority_dto_1.CreatePriorityDto,
        },
    }),
    (0, common_1.Controller)('priorities'),
    __metadata("design:paramtypes", [priority_service_1.PriorityService])
], PriorityController);
//# sourceMappingURL=priority.controller.js.map