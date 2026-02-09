import { Controller, Get } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Project } from './project.entity';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './project.dto';

@Crud({
  model: { type: Project },
  dto: {
    create: CreateProjectDto, 
    update: CreateProjectDto, 
    replace: CreateProjectDto,
  },
})
@Controller('projects')
export class ProjectController {
  constructor(public service: ProjectService) {}

  @Get('active')
  async findActiveProjects(): Promise<Project[]> {
    return this.service.findActiveProjects();
  }
}
