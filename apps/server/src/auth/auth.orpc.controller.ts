import { Controller, All, Req, Res, Inject } from "@nestjs/common";
import type { Request, Response } from "express";
import { RPCHandler } from "@orpc/server/node";
import { CORSPlugin } from "@orpc/server/plugins";
import { onError } from "@orpc/server";
import { AuthService } from "./auth.orpc.service";
import { createCompleteAuthRouter, type AuthContext } from "./auth.orpc.router";

@Controller("rpc/auth")
export class AuthRPCController {
  private handler: RPCHandler<AuthContext>;

  constructor(
    private readonly authService: AuthService,
    @Inject("CAPTCHA_SERVICE") private readonly captchaService?: any,
  ) {
    const router = createCompleteAuthRouter(authService, captchaService);

    this.handler = new RPCHandler(router, {
      plugins: [new CORSPlugin()],
      interceptors: [
        onError((error) => {
          console.error("Auth RPC Handler Error:", {
            message: error,
          });

          // You can also log to your logging service here
          // this.logger.error('Auth RPC Error', error)
        }),
      ],
    });
  }

  @All("*")
  async handleRPC(@Req() req: Request, @Res() res: Response) {
    const context: AuthContext = {
      req,
      res,
      user: req.user, // Set by Passport if authenticated
    };

    const { matched } = await this.handler.handle(req, res, {
      prefix: "/rpc/auth",
      context,
    });

    if (!matched) {
      res.status(404).json({
        error: "Not Found",
        message: "RPC endpoint not found",
      });
    }
  }
}
