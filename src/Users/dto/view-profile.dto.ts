import { UserRole } from './user-role';

export class viewProfileDTO {
  id: string;
  email: string;

  firstName: string;

  lastName: string;

  role: UserRole;
}
