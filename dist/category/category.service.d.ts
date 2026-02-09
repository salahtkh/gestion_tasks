import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
export declare class CategoryService extends TypeOrmCrudService<Category> {
    private readonly categoryRepository;
    constructor(categoryRepository: Repository<Category>);
}
