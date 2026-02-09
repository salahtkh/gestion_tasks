import { Test, TestingModule } from '@nestjs/testing';
import { TimeLogService } from './time-log.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TimeLog } from './time-log.entity';

const mockRepository = {
  find: jest.fn(),
  findOne: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  metadata: {
    connection: {
      options: {
        type: 'sqlite',
      },
    },
    columns: [],
    relations: [],
  },
};

describe('TimeLogService', () => {
  let service: TimeLogService;
  let repository: typeof mockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TimeLogService,
        {
          provide: getRepositoryToken(TimeLog),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TimeLogService>(TimeLogService);
    repository = module.get(getRepositoryToken(TimeLog));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
