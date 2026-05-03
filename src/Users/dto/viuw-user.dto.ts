import { UserRole } from './user-role';
import { UserStatus } from './user-status';

export class ViuwUserDto {
  id: string;
  email: string;

  firstName: string;

  lastName: string;

  role: UserRole;

  status: UserStatus;

  createdAt: Date;

  createdBy: string;
}
