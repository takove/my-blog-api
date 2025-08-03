import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
import { CreateUserDto, UpdateUserDto } from './user.dto';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
    },
  ];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  create(user: CreateUserDto): User {
    const newUser: User = {
      id: (this.users.length + 1).toString(),
      name: user.name,
      email: user.email,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: string, changes: UpdateUserDto): User {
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

  delete(id: string): { message: string } {
    const position = this.users.findIndex((user) => user.id === id);
    if (position === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    this.users.splice(position, 1);
    return { message: `User with ID ${id} deleted successfully` };
  }
}
