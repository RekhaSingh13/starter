import { os } from "@orpc/server";
import type { AuthContext } from "./auth.orpc.router";
import { BadRequestException } from "@nestjs/common";

/**
 * Middleware to validate captcha
 * This should integrate with your existing CaptchaService
 */
export function createCaptchaMiddleware(captchaService: any) {
  return os.middleware(async (input: any, context: AuthContext, meta) => {
    const captcha = input?.captcha;

    if (!captcha) {
      throw new BadRequestException("Captcha is required");
    }

    try {
      // Validate captcha using your existing service
      const isValid = await captchaService.validateCaptcha(
        captcha,
        context.req,
      );

      if (!isValid) {
        throw new BadRequestException("Invalid captcha");
      }

      // Return both context and output
      return {
        context,
        output: input, // Pass input through as output
      };
    } catch (error) {
      throw new BadRequestException("Captcha validation failed");
    }
  });
}

/**
 * Rate limiting middleware for oRPC
 */
export function createRateLimitMiddleware(options: {
  limit: number;
  ttl: number;
}) {
  const requestCounts = new Map<string, { count: number; resetAt: number }>();

  return os.middleware(async (input: any, context: AuthContext, meta) => {
    const identifier = context.req.ip || "unknown";
    const now = Date.now();

    let record = requestCounts.get(identifier);

    if (!record || now > record.resetAt) {
      record = { count: 0, resetAt: now + options.ttl };
      requestCounts.set(identifier, record);
    }

    if (record.count >= options.limit) {
      throw new BadRequestException("Too many requests");
    }

    record.count++;

    // Return both context and output
    return {
      context,
      output: input, // Pass input through as output
    };
  });
}
