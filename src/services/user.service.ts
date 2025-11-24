import { User } from "../types/user.types";
import { UserRepository } from "../repositories/user.repository";
import { CreateUserInput, UpdateUserInput } from "../dtos/user.dto";

export class UserService {
  private repo = new UserRepository();

  getAllUsers(): User[] {
    return this.repo.getAll();
  }

  getUserById(id: string): User {
    const user = this.repo.findById(id);
    if (!user) throw new Error("USER_NOT_FOUND");
    return user;
  }

  createUser(data: CreateUserInput): User {
    if (this.repo.findById(data.id)) throw new Error("ID_EXISTS");
    if (this.repo.findByEmail(data.email)) throw new Error("EMAIL_EXISTS");
    if (this.repo.findByUsername(data.username)) throw new Error("USERNAME_EXISTS");

    return this.repo.create(data);
  }

  updateUser(id: string, data: UpdateUserInput): User {
    const existing = this.repo.findById(id);
    if (!existing) throw new Error("USER_NOT_FOUND");

    const emailOwner = this.repo.findByEmail(data.email);
    if (emailOwner && emailOwner.id !== id) throw new Error("EMAIL_EXISTS");

    const usernameOwner = this.repo.findByUsername(data.username);
    if (usernameOwner && usernameOwner.id !== id) throw new Error("USERNAME_EXISTS");

    const updated: User = { ...existing, ...data };
    return this.repo.update(id, updated);
  }

  deleteUser(id: string): void {
    const existing = this.repo.findById(id);
    if (!existing) throw new Error("USER_NOT_FOUND");

    this.repo.delete(id);
  }
}
