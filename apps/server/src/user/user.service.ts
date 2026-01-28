import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  private users = new Map<string, any>();

  constructor() {
    this.users.set("1", {
      id: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      createdAt: new Date(),
    });
  }

  createUser(data: { name: string; email: string }) {
    const id = Math.random().toString(36).substring(7);
    const user = {
      id,
      ...data,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  getUser(id: string) {
    const user = this.users.get(id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }
}
