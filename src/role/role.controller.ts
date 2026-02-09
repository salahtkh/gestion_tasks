import { Controller } from '@nestjs/common';
import { Crud } from '@dataui/crud';
import { Role } from './role.entity';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Crud({
  model: {
    type: Role,
  },
  dto: {
    create: CreateRoleDto,
    update: UpdateRoleDto,
    replace: CreateRoleDto, // Assuming replace uses the same DTO as create
  },
})
@Controller('roles')
export class RoleController {
  constructor(public service: RoleService) {}
}
