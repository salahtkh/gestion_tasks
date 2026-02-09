import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Category } from './category.entity';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Crud({
  model: {
    type: Category,
  },
  dto: {
    create: CreateCategoryDto,
    update: UpdateCategoryDto,
    replace: CreateCategoryDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('categories')
export class CategoryController {
  constructor(public service: CategoryService) {}
}
