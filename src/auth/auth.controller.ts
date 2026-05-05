import { Body, Controller } from '@nestjs/common';
import { AccessDTO, LoginDTo } from './dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  login(@Body() data: LoginDTo): AccessDTO {
    return this.authService.login(data);
  }
}
