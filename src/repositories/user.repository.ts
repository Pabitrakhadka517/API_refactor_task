import { User } from "../types/user.types";

export class UserRepository {
  private users: User[] = [
    { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: 30 },
    { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: 25 },
  ];

  getAll(): User[] {
    return this.users;
  }

  findById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(u => u.email === email);
  }

  findByUsername(username: string): User | undefined {
    return this.users.find(u => u.username === username);
  }

  create(user: User): User {
    this.users.push(user);
    return user;
  }

  update(id: string, updatedUser: User): User {
    const index = this.users.findIndex(u => u.id === id);
    this.users[index] = updatedUser;
    return updatedUser;
  }

  delete(id: string): void {
    const index = this.users.findIndex(u => u.id === id);
    this.users.splice(index, 1);
  }
}
