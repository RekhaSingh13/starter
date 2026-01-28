import { Injectable, type ExecutionContext } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import type { Request, Response } from "express";

/**
 * Custom guard to integrate Passport authentication with oRPC
 * This can be used with NestJS @UseGuards decorator if needed
 */
@Injectable()
export class ORPCLocalAuthGuard extends AuthGuard("local") {
  override async canActivate(context: ExecutionContext) {
    const result = (await super.canActivate(context)) as boolean;
    const request = context.switchToHttp().getRequest();
    await super.logIn(request);
    return result;
  }
}

/**
 * Middleware to validate user authentication for oRPC
 * This integrates with your existing Passport local strategy
 */
export async function authenticateWithPassport(
  req: Request,
  res: Response,
  userId: string,
  password: string,
  authService: any,
): Promise<any> {
  try {
    // Validate user using your existing service
    const user = await authService.validateUser(userId, password);

    // Invalidate previous sessions
    await authService.invalidateUserSessions(user.id);

    // Log in the user (sets up session)
    await new Promise<void>((resolve, reject) => {
      req.logIn(user, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    return user;
  } catch (error) {
    throw error;
  }
}

/**
 * Helper to check if request is authenticated
 */
export function isAuthenticated(req: Request): boolean {
  return req.isAuthenticated();
}

/**
 * Helper to get authenticated user from request
 */
export function getAuthenticatedUser(req: Request): any {
  if (!req.isAuthenticated()) {
    return null;
  }
  return req.user;
}
