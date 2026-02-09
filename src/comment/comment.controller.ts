import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Comment } from './comment.entity';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Crud({
  model: {
    type: Comment,
  },
  dto: {
    create: CreateCommentDto,
    update: UpdateCommentDto,
    replace: CreateCommentDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('comments')
export class CommentController {
  constructor(public service: CommentService) {}
}
