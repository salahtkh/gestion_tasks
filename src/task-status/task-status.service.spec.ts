import { Test, TestingModule } from '@nestjs/testing';
import { TaskStatusService } from './task-status.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskStatus } from './task-status.entity';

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

describe('TaskStatusService', () => {
  let service: TaskStatusService;
  let repository: typeof mockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskStatusService,
        {
          provide: getRepositoryToken(TaskStatus),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TaskStatusService>(TaskStatusService);
    repository = module.get(getRepositoryToken(TaskStatus));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
