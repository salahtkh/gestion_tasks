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
exports.EmployeeController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const employee_entity_1 = require("./employee.entity");
const employee_service_1 = require("./employee.service");
const employee_dto_1 = require("./employee.dto");
const employee_update_dto_1 = require("./employee-update.dto");
const replace_employee_dto_1 = require("./dto/replace-employee.dto");
let EmployeeController = class EmployeeController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.EmployeeController = EmployeeController;
exports.EmployeeController = EmployeeController = __decorate([
    (0, crud_1.Crud)({
        model: {
            type: employee_entity_1.Employee,
        },
        dto: {
            create: employee_dto_1.CreateEmployeeDto,
            update: employee_update_dto_1.UpdateEmployeeDto,
            replace: replace_employee_dto_1.ReplaceEmployeeDto
        },
        routes: {},
    }),
    (0, common_1.Controller)('employees'),
    __metadata("design:paramtypes", [employee_service_1.EmployeeService])
], EmployeeController);
//# sourceMappingURL=employee.controller.js.map