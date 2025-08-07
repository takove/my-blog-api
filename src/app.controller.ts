import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { UsersService } from './users/users.service';
import type { User } from './users/user.model';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly usersService: UsersService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/my-test/:id')
  getUserById(@Param('id') id: string): User {
    return this.usersService.getUserById(id);
  }
}
