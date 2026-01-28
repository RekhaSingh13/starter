import { Controller, All, Req, Res } from "@nestjs/common";
import type { Request, Response } from "express";
import { RPCHandler } from "@orpc/server/node";
import { CORSPlugin } from "@orpc/server/plugins";
import { onError } from "@orpc/server";
import { AppService } from "../user/user.service.js";
import { createRPCRouter } from "./orpc.router.js";

@Controller("rpc")
export class RPCController {
  private handler: RPCHandler<any>;

  constructor(private readonly appService: AppService) {
    const router = createRPCRouter(appService);
    this.handler = new RPCHandler(router, {
      plugins: [new CORSPlugin()],
      interceptors: [
        onError((error) => {
          console.error("RPC Handler Error:", error);
        }),
      ],
    });
  }

  @All("*")
  async handleRPC(@Req() req: Request, @Res() res: Response) {
    const { matched } = await this.handler.handle(req, res, {
      prefix: "/rpc",
      context: {},
    });

    if (!matched) {
      res.status(404).send("Not Found");
    }
  }
}
