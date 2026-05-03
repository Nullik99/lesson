import { Controller } from '@nestjs/common';
import { AccessDTO, LoginDTo } from './dto';
import { viewProfileDTO } from 'src/Users/dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  login(@Body() data: LoginDTo): AccessDTO {}
}
