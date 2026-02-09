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
exports.AttachmentController = void 0;
const common_1 = require("@nestjs/common");
const crud_1 = require("@dataui/crud");
const attachment_entity_1 = require("./attachment.entity");
const attachment_service_1 = require("./attachment.service");
const create_attachment_dto_1 = require("./dto/create-attachment.dto");
const update_attachment_dto_1 = require("./dto/update-attachment.dto");
let AttachmentController = class AttachmentController {
    service;
    constructor(service) {
        this.service = service;
    }
};
exports.AttachmentController = AttachmentController;
exports.AttachmentController = AttachmentController = __decorate([
    (0, crud_1.Crud)({
        model: {
            type: attachment_entity_1.Attachment,
        },
        dto: {
            create: create_attachment_dto_1.CreateAttachmentDto,
            update: update_attachment_dto_1.UpdateAttachmentDto,
            replace: create_attachment_dto_1.CreateAttachmentDto,
        },
    }),
    (0, common_1.Controller)('attachments'),
    __metadata("design:paramtypes", [attachment_service_1.AttachmentService])
], AttachmentController);
//# sourceMappingURL=attachment.controller.js.map