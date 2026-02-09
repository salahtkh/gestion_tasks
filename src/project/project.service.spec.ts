import { Test, TestingModule } from '@nestjs/testing';
import { ProjectService } from './project.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity';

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

describe('ProjectService', () => {
  let service: ProjectService;
  let repository: typeof mockRepository; // Use typeof mockRepository for type safety

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProjectService,
        {
          provide: getRepositoryToken(Project),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ProjectService>(ProjectService);
    repository = module.get(getRepositoryToken(Project)); // Get the mock repository instance
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call find with isActive: true when findActiveProjects is called', async () => {
    mockRepository.find.mockResolvedValue([]); // Mock return value
    await service.findActiveProjects();
    expect(mockRepository.find).toHaveBeenCalledWith({ where: { isActive: true } });
  });
});
