import { Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { type Request, type Response } from "express";
import type { Session } from "express-session";

import { ClusterService, RedisService } from "@liaoliaots/nestjs-redis";
import { type Redis, type Cluster } from "ioredis";
import { JwtService } from "@nestjs/jwt";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

import { db } from "../db";
import { users } from "../db/schema";

import { decipherMessageRSA } from "../utils/crypto";
import { promisify } from "../utils/utils";
import nanoid from "../utils/nanoid";

import type { EncryptedPasswordPayload } from "./auth.type";
import type { UserWithoutSensitiveData } from "../user/user.type";

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly redisService: RedisService,
    private readonly clusterService: ClusterService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  private get redis(): Redis | Cluster {
    return this.configService.get("REDIS_CLUSTER")
      ? this.clusterService.getOrThrow()
      : this.redisService.getOrThrow();
  }

  private createLoginNonceKey(identifier: { type: string; value: string }) {
    return `login:nonce:${identifier.type}:${identifier.value
      .trim()
      .toLowerCase()}`;
  }

  async loginNonce(identifier: { type: string; value: string }) {
    const nonce = nanoid(16);
    const key = this.createLoginNonceKey(identifier);

    await this.redis.set(key, nonce, "EX", 5 * 60);

    return { nonce };
  }

  private async consumeLoginNonce(params: {
    identifier: { type: string; value: string };
    nonce: string;
  }): Promise<boolean> {
    const key = this.createLoginNonceKey(params.identifier);
    const stored = await this.redis.get(key);
    if (!stored) return false;

    await this.redis.del(key);
    return stored === params.nonce;
  }

  async validateUser(
    userId: string,
    encryptedPassword: string,
  ): Promise<UserWithoutSensitiveData> {
    const privateKey = this.configService.get("CRYPTO_PRIVATE_KEY");

    const { message: password, nonce } =
      decipherMessageRSA<EncryptedPasswordPayload>(
        encryptedPassword,
        privateKey,
      );

    if (!password || !nonce) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const nonceValid = await this.consumeLoginNonce({
      identifier: { type: "userId", value: userId },
      nonce,
    });

    if (!nonceValid) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const [user] = await db
      .select({
        id: users.id,
        userId: users.userId,
        email: users.email,
        name: users.name,
        password: users.password,
      })
      .from(users)
      .where(eq(users.userId, userId))
      .limit(1);

    if (!user || !user.password) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const { password: _, ...safeUser } = user;
    return { ...safeUser, id: String(user.id) };
  }

  async logout(request: Request & { session: Session }) {
    await promisify((cb) => request.logOut(cb));
    await promisify((cb) => request.session.destroy(cb));
    return { success: true };
  }
}
