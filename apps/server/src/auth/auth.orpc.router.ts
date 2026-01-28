import { os } from "@orpc/server";
import { z } from "zod";
import { AuthService } from "./auth.orpc.service";
import type { Request, Response } from "express";
import { authenticated, authorizedFor } from "./auth.orpc.middleware";
import {
  createCaptchaMiddleware,
  createRateLimitMiddleware,
} from "./ auth.orpc.captcha.middleware";

import { authenticateWithPassport } from "./auth.orpc.guard";

const loginNonceInputSchema = z.object({
  identifier: z.object({
    type: z.enum(["userId", "mobileNumber"]),
    value: z.string(),
  }),
});

const loginInputSchema = z.object({
  userId: z.string(),
  password: z.string(),
  captcha: z.string().optional(),
});

export type AuthContext = {
  req: Request;
  res: Response;
  user?: any;
};

function getUser(context: AuthContext) {
  return context.user ?? context.req.user;
}

export function createCompleteAuthRouter(
  authService: AuthService,
  captchaService?: any,
) {
  // Base procedure
  const baseProcedure = os.$context<AuthContext>();

  // Create middleware instances
  const captchaMiddleware = captchaService
    ? createCaptchaMiddleware(captchaService)
    : null;

  const loginRateLimit = createRateLimitMiddleware({ limit: 10, ttl: 60000 });
  const forgotPasswordRateLimit = createRateLimitMiddleware({
    limit: 3,
    ttl: 60000,
  });

  // Protected procedures
  const authenticatedProcedure = baseProcedure.use(authenticated as any);

  return baseProcedure.router({
    auth: {
      /**
       * Get login nonce - Rate limited
       */
      loginNonce: baseProcedure
        .use(loginRateLimit as any)
        .input(loginNonceInputSchema)
        .handler(async ({ input }) => {
          return authService.loginNonce(input.identifier);
        }),

      /**
       * Login - With captcha and authentication
       */
      login: baseProcedure
        .use((captchaMiddleware || loginRateLimit) as any)
        .input(loginInputSchema)
        .handler(async ({ input, context }) => {
          // Authenticate using Passport local strategy
          const user = await authenticateWithPassport(
            context.req,
            context.res,
            input.userId,
            input.password,
            authService,
          );

          return {
            status: 200,
            body: { user },
          };
        }),

      /**
       * Initiate forgot password - Rate limited
       */
      // initiateForgotPassword: baseProcedure
      //   .use(forgotPasswordRateLimit as any)
      //   .input(initiateForgotPasswordInputSchema)
      //   .handler(
      //     async ({
      //       input,
      //       context,
      //     }: {
      //       input: z.infer<typeof initiateForgotPasswordInputSchema>;
      //       context: AuthContext;
      //     }) => {
      //       return authService.initiateForgotPassword(input, context.res);
      //     },
      //   ),

      /**
       * Reset password - Rate limited
       */
      // resetPassword: baseProcedure
      //   .use(forgotPasswordRateLimit as any)
      //   .input(resetPasswordInputSchema)
      //   .handler(
      //     async ({
      //       input,
      //       context,
      //     }: {
      //       input: z.infer<typeof resetPasswordInputSchema>;
      //       context: AuthContext;
      //     }) => {
      //       return authService.resetPassword(input, context.req);
      //     },
      //   ),

      // /**
      //  * Resend forgot password OTP - Rate limited
      //  */
      // resendForgotPasswordOTP: baseProcedure
      //   .use(forgotPasswordRateLimit as any)
      //   .handler(async ({ context }: { context: AuthContext }) => {
      //     return authService.resendForgotPasswordOTP(context.req);
      //   }),

      /**
       * Logout - Requires authentication
       */
      logout: authenticatedProcedure.handler(async ({ context }) => {
        return authService.logout(context.req);
      }),

      /**
       * Get current user - Protected
       */
      getCurrentUser: authenticatedProcedure.handler(
        async ({ context }: { context: AuthContext }) => {
          const user = getUser(context);
          return {
            status: 200,
            body: { user },
          };
        },
      ),

      /**
       * Example: Super admin only endpoint
       */
      adminOnlyAction: authenticatedProcedure
        .use(authorizedFor(["SUPER_ADMIN"]) as any)
        .handler(async ({ context }: { context: AuthContext }) => {
          return {
            status: 200,
            body: { message: "Admin action performed" },
          };
        }),
    },
  });
}
