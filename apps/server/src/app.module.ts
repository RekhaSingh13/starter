import { Module } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { AppController } from "./user/user.controller.js";
import { RPCController } from "./orpc/orpc.controller.js";
import { AppService } from "./user/user.service.js";
import { ORPCModule, onError } from "@orpc/nest";

@Module({
  imports: [
    ORPCModule.forRootAsync({
      useFactory: (request: any) => ({
        context: { request },
        interceptors: [
          onError((error) => {
            console.error("oRPC Error:", error);
          }),
        ],
        eventIteratorKeepAliveInterval: 5000,
      }),
      inject: [REQUEST],
    }),
  ],
  controllers: [AppController, RPCController],
  providers: [AppService],
})
export class AppModule {}
