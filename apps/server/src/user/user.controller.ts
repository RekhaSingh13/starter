import { Controller } from "@nestjs/common";
import { Implement, implement } from "@orpc/nest";
import { createUser, getUserContract } from "@repo/contract";
import { AppService } from "./user.service.js";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Implement(createUser)
  createUser() {
    return implement(createUser).handler(({ input }) => {
      return this.appService.createUser(input);
    });
  }

  @Implement(getUserContract)
  getUser() {
    return implement(getUserContract).handler(({ input }) => {
      return this.appService.getUser(input.id);
    });
  }
}
