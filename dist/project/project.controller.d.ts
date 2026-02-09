import { Project } from './project.entity';
import { ProjectService } from './project.service';
export declare class ProjectController {
    service: ProjectService;
    constructor(service: ProjectService);
    findActiveProjects(): Promise<Project[]>;
}
