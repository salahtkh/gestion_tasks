import { Test, TestingModule } from '@nestjs/testing';
import { TimeLogController } from './time-log.controller';
import { TimeLogService } from './time-log.service';
import { TimeLog } from './time-log.entity';

describe('TimeLogController', () => {
  let controller: TimeLogController;
  let service: TimeLogService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TimeLogController],
      providers: [
        {
          provide: TimeLogService,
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

    controller = module.get<TimeLogController>(TimeLogController);
    service = module.get<TimeLogService>(TimeLogService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
