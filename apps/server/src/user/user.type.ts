import type { UserSchema } from "@repo/contract";

export type UserWithoutSensitiveData = Pick<
  UserSchema,
  "id" | "userId" | "email" | "name"
>;
