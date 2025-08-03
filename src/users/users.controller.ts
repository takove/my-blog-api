import { Controller, Get, NotFoundException, Param, Post, Body, Delete, Put } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from './user.dto';
import { UsersService } from './users.service';

interface User {
  id: string;
  name: string;
  email: string;
}

@Controller('users')
export class UsersController {

  constructor(private usersService: UsersService) {}

  private nextId = 3;

  @Get()
  getUsers(): User[] {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Post()
  createUser(@Body() body: CreateUserDto) {
    const newUser: User = {
      id: this.nextId.toString(),
      name: body.name,
      email: body.email,
    };

    this.users.push(newUser);
    this.nextId++;
    return newUser;
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    const position = this.users.findIndex((user) => user.id === id);
    if (position === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    this.users.splice(position, 1);
    return { message: `User with ID ${id} deleted successfully` };
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() changes: UpdateUserDto) {
    const position = this.users.findIndex((user) => user.id === id);
    if (position === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    const user = this.users[position];
    this.users[position] = {
      ...user,
      ...changes,
    };
    return this.users[position];
  }
}
