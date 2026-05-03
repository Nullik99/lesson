import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ResetPasswordDTO, SetPasswordDTO, viewProfileDTO } from './dto';
import { randomUUID } from 'crypto';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileServise: ProfileService) {}
  @Get()
  getProfile(): viewProfileDTO {
    return this.profileServise.getSelf(randomUUID());
  }
  @Post('/reset')
  @HttpCode(HttpStatus.NO_CONTENT)
  resetPassword(@Body() data: ResetPasswordDTO): void {}
  @HttpCode(HttpStatus.NO_CONTENT)
  @Post('password')
  setPassword(@Body() data: SetPasswordDTO): void {}
}
