import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { BanUserDto, CreateUserDto, ViuwUserDto } from './dto';
import { IdParamDTO } from 'src/common';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}
  @Post()
  crate(@Body() data: CreateUserDto): ViuwUserDto {
    return this.userService.create(data);
  }
  @Get()
  get(): ViuwUserDto[] {
    return this.userService.get();
  }
  @Get(':id')
  getone(@Param() { id }: IdParamDTO): ViuwUserDto {
    return this.userService.getOne(id);
  }
  @Put(':id')
  update(
    @Param() { id }: IdParamDTO,
    @Body() data: CreateUserDto,
  ): ViuwUserDto {
    return this.userService.update(id, data);
  }
  @Post(':id/ban')
  ban(@Param() { id }: IdParamDTO, @Body() data: BanUserDto): ViuwUserDto {
    return this.userService.ban(id, data);
  }
}
