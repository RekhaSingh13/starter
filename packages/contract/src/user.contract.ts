import { oc } from "@orpc/contract";
import { userInfo } from "os";
import { z } from "zod";

export const user = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  email: z.string().email(),
});

export type UserSchema = z.infer<typeof user>;

export const createUser = oc
  .route({
    method: "GET",
    path: "/users",
  })
  .input(
    z.object({
      name: z.string(),
      email: z.string().email(),
    }),
  )
  .output(
    z.object({
      id: z.string(),
      name: z.string(),
      email: z.string(),
      createdAt: z.date(),
    }),
  );

export const getCurrentUser = oc
  .route({
    method: "GET",
    path: "/me",
    successStatus: 200,
  })
  .input(
    z.object({
      name: z.string(),
      userId: z.string(),
      email: z.string().email(),
    }),
  )
  .output(
    z.object({
      user,
    }),
  );

export const updateUser = oc
  .route({
    method: "POST",
    path: "/update",
    successStatus: 200,
  })
  .input(
    z.object({
      name: z.string().min(1).optional(),
      email: z.string().optional().nullable(),
      mobileNumber: z
        .string()
        .regex(/^\d{10}$/, "Invalid mobile number")
        .optional()
        .nullable(),
    }),
  )
  .output(
    z.object({
      user,
    }),
  );

export const changePassword = oc
  .route({
    method: "POST",
    path: "/update/password",
    successStatus: 200,
  })
  .input(
    z.object({
      currentPassword: z.string(),
      newPassword: z.string(),
    }),
  )
  .output(
    z.object({
      user,
    }),
  );

export const getUserContract = oc
  .route({
    path: "/users/:id",
  })
  .input(
    z.object({
      id: z.string(),
    }),
  )
  .output(
    z.object({
      id: z.string(),
      name: z.string(),
      email: z.string(),
    }),
  );
