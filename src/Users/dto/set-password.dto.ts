import { IsEmail, IsStrongPassword, Length } from 'class-validator';

export class SetPasswordDTO {
  @IsEmail()
  email: string;
  @Length(1, 100)
  token: string;
  @IsStrongPassword()
  password: string;
}
