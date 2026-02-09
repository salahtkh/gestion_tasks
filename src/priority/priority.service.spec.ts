import { Test, TestingModule } from '@nestjs/testing';
import { PriorityService } from './priority.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Priority } from './priority.entity';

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

describe('PriorityService', () => {
  let service: PriorityService;
  let repository: typeof mockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PriorityService,
        {
          provide: getRepositoryToken(Priority),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PriorityService>(PriorityService);
    repository = module.get(getRepositoryToken(Priority));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
