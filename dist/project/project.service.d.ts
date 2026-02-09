import { TypeOrmCrudService } from '@dataui/crud-typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity';
export declare class ProjectService extends TypeOrmCrudService<Project> {
    private readonly projectRepository;
    constructor(projectRepository: Repository<Project>);
    findActiveProjects(): Promise<Project[]>;
}
