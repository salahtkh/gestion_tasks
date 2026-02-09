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
exports.DepartmentController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const department_entity_1 = require("./department.entity");
const department_service_1 = require("./department.service");
const department_dto_1 = require("./department.dto");
let DepartmentController = class DepartmentController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.DepartmentController = DepartmentController;
exports.DepartmentController = DepartmentController = __decorate([
    (0, crud_1.Crud)({
        model: { type: department_entity_1.Department },
        dto: {
            create: department_dto_1.CreateDepartmentDto,
            update: department_dto_1.CreateDepartmentDto,
            replace: department_dto_1.CreateDepartmentDto,
        },
    }),
    (0, common_1.Controller)('departments'),
    __metadata("design:paramtypes", [department_service_1.DepartmentService])
], DepartmentController);
//# sourceMappingURL=department.controller.js.map