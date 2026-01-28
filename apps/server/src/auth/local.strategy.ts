import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "./auth.orpc.service";
import { type UserWithoutSensitiveData } from "../user/user.type";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      usernameField: "userId",
    });
  }

  async validate(
    userId: string,
    password: string,
  ): Promise<UserWithoutSensitiveData> {
    const user = await this.authService.validateUser(userId, password);
    // await this.authService.invalidateUserSessions(user.id);
    return user;
  }
}
