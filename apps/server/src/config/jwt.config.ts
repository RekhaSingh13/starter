import { ConfigService } from "@nestjs/config";
import { type JwtModuleOptions } from "@nestjs/jwt";
import { type Environment } from "./env.config";

export async function jwtConfig(
  configService: ConfigService<Environment>,
): Promise<JwtModuleOptions> {
  return {
    secret: configService.get("JWT_SECRET"),
    signOptions: {
      expiresIn: configService.get("JWT_EXPIRY"),
    },
  };
}
