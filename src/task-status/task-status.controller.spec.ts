import { Test, TestingModule } from '@nestjs/testing';
import { TaskStatusController } from './task-status.controller';
import { TaskStatusService } from './task-status.service';
import { TaskStatus } from './task-status.entity';

describe('TaskStatusController', () => {
  let controller: TaskStatusController;
  let service: TaskStatusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskStatusController],
      providers: [
        {
          provide: TaskStatusService,
          useValue: {
            // Mock base CRUD methods provided by CrudService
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

    controller = module.get<TaskStatusController>(TaskStatusController);
    service = module.get<TaskStatusService>(TaskStatusService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
