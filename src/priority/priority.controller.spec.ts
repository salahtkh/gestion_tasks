import { Test, TestingModule } from '@nestjs/testing';
import { PriorityController } from './priority.controller';
import { PriorityService } from './priority.service';
import { Priority } from './priority.entity';

describe('PriorityController', () => {
  let controller: PriorityController;
  let service: PriorityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PriorityController],
      providers: [
        {
          provide: PriorityService,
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

    controller = module.get<PriorityController>(PriorityController);
    service = module.get<PriorityService>(PriorityService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
