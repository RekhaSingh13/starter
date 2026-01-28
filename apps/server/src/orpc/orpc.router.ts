import { os } from "@orpc/server";
import { z } from "zod";
import { AppService } from "../user/user.service.js";

export function createRPCRouter(appService: AppService) {
  return os.router({
    user: {
      create: os
        .input(
          z.object({
            name: z.string(),
            email: z.string().email(),
          }),
        )
        .handler(async ({ input }) => {
          return appService.createUser(input);
        }),
      get: os
        .input(
          z.object({
            id: z.string(),
          }),
        )
        .handler(async ({ input }) => {
          return appService.getUser(input.id);
        }),
    },
  });
}
