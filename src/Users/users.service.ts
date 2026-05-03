import { Injectable } from '@nestjs/common';
import {
  BanUserDto,
  CreateUserDto,
  UserRole,
  UserStatus,
  ViuwUserDto,
} from './dto';
import { randomUUID } from 'crypto';

@Injectable()
export class UsersService {
  create(data: CreateUserDto): ViuwUserDto {
    return {
      ...data,
      id: randomUUID(),
      status: UserStatus.Active,
      createdAt: new Date(),
      createdBy: randomUUID(),
    };
  }
  get(): ViuwUserDto[] {
    return [];
  }

  getOne(id: string): ViuwUserDto {
    return {
      id,
      email: 'exaple@mainModule.ru',
      firstName: 'Dilshod',

      lastName: 'Abdurah',

      role: UserRole.User,

      status: UserStatus.Active,

      createdAt: new Date(),

      createdBy: randomUUID(),
    };
  }
  update(id: string, data: CreateUserDto): ViuwUserDto {
    return {
      ...data,
      id,
      status: UserStatus.Active,
      createdAt: new Date(),
      createdBy: randomUUID(),
    };
  }
  ban(id: string, data: BanUserDto): ViuwUserDto {
    return {
      ...data,
      id,
      email: 'exaple@mainModule.ru',
      firstName: 'Dilshod',

      lastName: 'Abdurah',

      role: UserRole.User,

      status: UserStatus.Banned,

      createdAt: new Date(),

      createdBy: randomUUID(),
    };
  }
}
