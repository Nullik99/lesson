import { IsEmail, IsStrongPassword } from 'class-validator';

export class LoginDTo {
  @IsEmail()
  email: string;
  @IsStrongPassword()
  password: string;
}
