import { createParamDecorator, type ExecutionContext } from "@nestjs/common";
import { type UserWithoutSensitiveData } from "../user/user.type";
import type { AuthContext } from "./auth.orpc.router";

/**
 * Extract user from oRPC context
 */
export function getUser(context: AuthContext): UserWithoutSensitiveData {
  return context.user as UserWithoutSensitiveData;
}

/**
 * NestJS decorator to extract user from request (for compatibility)
 */
export const RPCUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = <UserWithoutSensitiveData>request.user;
    return user;
  },
);
