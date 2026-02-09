import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Attachment } from './attachment.entity';
export declare class AttachmentService extends TypeOrmCrudService<Attachment> {
    private readonly attachmentRepository;
    constructor(attachmentRepository: Repository<Attachment>);
}
