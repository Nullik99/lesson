import { Injectable } from '@nestjs/common';
import { UserRole, viewProfileDTO } from './dto';

@Injectable()
export class ProfileService {
  public getSelf(id: string): viewProfileDTO {
    return {
      id,
      email: 'user@mail.ru',

      firstName: 'fName',

      lastName: '2Name',

      role: UserRole.User,
    };
  }
}
