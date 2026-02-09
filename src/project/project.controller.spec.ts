import { Test, TestingModule } from '@nestjs/testing';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';

describe('ProjectController', () => {
  let controller: ProjectController;
  let service: ProjectService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProjectController],
      providers: [
        {
          provide: ProjectService,
          useValue: {
            // Mock methods used by the controller
            findActiveProjects: jest.fn().mockResolvedValue([]),
            // Add other crud methods if needed by the controller, e.g.
            getManyBase: jest.fn().mockResolvedValue([]),
            getOneBase: jest.fn().mockResolvedValue({}),
            createOneBase: jest.fn().mockResolvedValue({}),
            updateOneBase: jest.fn().mockResolvedValue({}),
            replaceOneBase: jest.fn().mockResolvedValue({}),
            deleteOneBase: jest.fn().mockResolvedValue({}),
          },
        },
      ],
    }).compile();

    controller = module.get<ProjectController>(ProjectController);
    service = module.get<ProjectService>(ProjectService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // Example test for the new custom route
  it('should return an array of active projects', async () => {
    const result = []; // Mocked return value
    jest.spyOn(service, 'findActiveProjects').mockResolvedValue(result);

    expect(await controller.findActiveProjects()).toBe(result);
  });
});
