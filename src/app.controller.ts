import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { UsersService } from './users/users.service';
import type { User } from './users/user.model';
import { ConfigService } from '@nestjs/config';
import { Env } from './users/env.model';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService<Env>,
  ) {}

  @Get()
  getHello(): string {
    const port = this.configService.get('PORT', { infer: true });
    console.log(`Server is running on port: ${port}`);
    return this.appService.getHello();
  }

  @Get('/my-test/:id')
  getUserById(@Param('id') id: string): User {
    return this.usersService.getUserById(id);
  }
}
