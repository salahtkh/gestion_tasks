import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Comment } from './comment.entity';
export declare class CommentService extends TypeOrmCrudService<Comment> {
    private readonly commentRepository;
    constructor(commentRepository: Repository<Comment>);
}
