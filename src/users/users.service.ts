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

  private nextId = 3;

  findAll(): User[] {
    return this.users;
  }

  getUserById(id: string): User {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  create(user: CreateUserDto): User {
    const newUser: User = {
      id: this.nextId.toString(),
      name: user.name,
      email: user.email,
    };
    this.users.push(newUser);
    this.nextId++;
    return newUser;
  }

  update(id: string, changes: UpdateUserDto): User {
    const position = this.findOne(id);
    const currentData = this.users[position];
    // ✅ Clonación explícita campo por campo
    const updatedUser: User = {
      id: currentData.id,
      name: changes.name !== undefined ? changes.name : currentData.name,
      email: changes.email !== undefined ? changes.email : currentData.email,
    };

    this.users[position] = updatedUser;
    return updatedUser;
  }

  delete(id: string): { message: string } {
    const position = this.findOne(id);
    this.users.splice(position, 1);
    return { message: `User with ID ${id} deleted successfully` };
  }

  private findOne(id: string): number {
    const position = this.users.findIndex((user) => user.id === id);
    if (position === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return position; // Returns the INDEX (number)
  }
}
