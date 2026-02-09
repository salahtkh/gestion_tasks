import { Test, TestingModule } from '@nestjs/testing';
import { AttachmentService } from './attachment.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attachment } from './attachment.entity';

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

describe('AttachmentService', () => {
  let service: AttachmentService;
  let repository: typeof mockRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AttachmentService,
        {
          provide: getRepositoryToken(Attachment),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<AttachmentService>(AttachmentService);
    repository = module.get(getRepositoryToken(Attachment));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
