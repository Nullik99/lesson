import { Injectable } from '@nestjs/common';
import { AccessDTO, LoginDTo } from './dto';
import { ProfileService } from 'src/Users/profile.service';
import { randomUUID } from 'crypto';

@Injectable()
export class AuthService {
  constructor(private readonly profileService: ProfileService) {}
  login(data: LoginDTo): AccessDTO {
    const id = randomUUID();
    const profile = this.profileService.getSelf(id);
    return { ...profile, token: 'hello' };
  }
}
