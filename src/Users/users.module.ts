import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';

@Module({
  providers: [UsersService, ProfileService],
  controllers: [UsersController, ProfileController],
})
export class UsersModule {}
