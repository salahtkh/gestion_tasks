import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { Task } from './task.entity'; // Not strictly needed for controller test, but good for context

describe('TaskController', () => {
  let controller: TaskController;
  let service: TaskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [
        {
          provide: TaskService,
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

    controller = module.get<TaskController>(TaskController);
    service = module.get<TaskService>(TaskService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
