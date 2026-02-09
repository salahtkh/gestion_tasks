import { Test, TestingModule } from '@nestjs/testing';
import { AttachmentController } from './attachment.controller';
import { AttachmentService } from './attachment.service';
import { Attachment } from './attachment.entity';

describe('AttachmentController', () => {
  let controller: AttachmentController;
  let service: AttachmentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AttachmentController],
      providers: [
        {
          provide: AttachmentService,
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

    controller = module.get<AttachmentController>(AttachmentController);
    service = module.get<AttachmentService>(AttachmentService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
