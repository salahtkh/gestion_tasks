import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentService } from './department.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Department } from './department.entity';

// Create a mock for the TypeORM Repository
const mockRepository = {
  find: jest.fn(),
  findOne: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  // Mock metadata and connection properties required by TypeOrmCrudService
  metadata: {
    connection: {
      options: {
        type: 'sqlite', // Or any other database type your project uses
      },
    },
    columns: [], // Add mock columns if TypeOrmCrudService inspects them
    relations: [], // Add mock relations if TypeOrmCrudService inspects them
  },
};

describe('DepartmentService', () => {
  let service: DepartmentService;
  let repository: typeof mockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DepartmentService,
        {
          provide: getRepositoryToken(Department),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<DepartmentService>(DepartmentService);
    repository = module.get(getRepositoryToken(Department));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
