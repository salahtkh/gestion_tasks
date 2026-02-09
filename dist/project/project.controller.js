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
exports.ProjectController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const project_entity_1 = require("./project.entity");
const project_service_1 = require("./project.service");
const project_dto_1 = require("./project.dto");
let ProjectController = class ProjectController {
    service;
    constructor(service) {
        this.service = service;
    }
    async findActiveProjects() {
        return this.service.findActiveProjects();
    }
};
exports.ProjectController = ProjectController;
__decorate([
    (0, common_1.Get)('active'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ProjectController.prototype, "findActiveProjects", null);
exports.ProjectController = ProjectController = __decorate([
    (0, crud_1.Crud)({
        model: { type: project_entity_1.Project },
        dto: {
            create: project_dto_1.CreateProjectDto,
            update: project_dto_1.CreateProjectDto,
            replace: project_dto_1.CreateProjectDto,
        },
    }),
    (0, common_1.Controller)('projects'),
    __metadata("design:paramtypes", [project_service_1.ProjectService])
], ProjectController);
//# sourceMappingURL=project.controller.js.map