import { os } from "@orpc/server";
import type { AuthContext } from "./auth.orpc.router";
import { UnauthorizedException } from "@nestjs/common";

/**
 * Middleware to check if user is authenticated
 */
export const authenticated = os.middleware(
  async (input, context: AuthContext, meta) => {
    if (!context.req.isAuthenticated()) {
      throw new UnauthorizedException("User is not authenticated");
    }

    return {
      context: {
        ...context,
        user: context.req.user,
      },
      output: input,
    };
  },
);

/**
 * Middleware factory for role-based authorization
 */
export function authorizedFor(userRole: string | string[]) {
  return os.middleware(async (input, context: AuthContext, meta) => {
    const user = context.req.user as any;

    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    const allowedRoles = Array.isArray(userRole) ? userRole : [userRole];

    if (user.role === "SUPER_ADMIN" || allowedRoles.includes(user.role)) {
      return {
        context: {
          ...context,
          user,
        },
        output: input,
      };
    }

    throw new UnauthorizedException("Insufficient permissions");
  });
}
