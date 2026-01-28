import { Module } from "@nestjs/common";
import { RPCController } from "./orpc.controller.js";
import { AppService } from "../user/user.service.js";

@Module({
  controllers: [RPCController],
  providers: [AppService],
  exports: [AppService],
})
export class OrpcModule {}
