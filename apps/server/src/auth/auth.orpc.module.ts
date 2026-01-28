import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { AuthRPCController } from "./auth.orpc.controller";
import { LocalStrategy } from "./local.strategy";
import { AuthService } from "./auth.orpc.service";

import { SessionSerializer } from "./session.serializer";
import { JwtModule } from "@nestjs/jwt";
import { jwtConfig } from "../config/jwt.config";

@Module({
  imports: [
    PassportModule.register({
      property: "user",
      session: true,
    }),
    ConfigModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: jwtConfig,
      imports: [ConfigModule],
    }),
  ],
  controllers: [AuthRPCController],
  providers: [LocalStrategy, AuthService, SessionSerializer, ConfigService],
  exports: [PassportModule],
})
export class AuthModule {}
