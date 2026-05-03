import { Module } from '@nestjs/common';
import { UsersModule } from './Users';
import { AuthModule } from './auth';

@Module({
  imports: [UsersModule, AuthModule],
})
export class AppModule {}
