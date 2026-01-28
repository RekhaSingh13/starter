import { oc } from "@orpc/contract";
import { z } from "zod";

const user = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  email: z.string().email(),
});

export const loginNonce = oc
  .route({
    method: "POST",
    path: "/auth/login/nonce",
    successStatus: 200,
  })
  .input(
    z.object({
      identifier: z.object({
        type: z.enum(["userId"]),
        value: z.string(),
      }),
    }),
  )
  .output(
    z.object({
      nonce: z.string(),
    }),
  );

export const login = oc
  .route({
    method: "POST",
    path: "/auth/login",
    successStatus: 200,
  })
  .input(
    z.object({
      userId: z.string(),
      password: z.string().min(8),
      userType: z.string().nullish(),
    }),
  )
  .output(
    z.object({
      user,
    }),
  );

export const initiateForgotPassword = oc
  .route({
    method: "POST",
    path: "/auth/forgot-password/initiate",
    successStatus: 200,
  })
  .input(
    z.object({
      userId: z.string(),
    }),
  )
  .output(
    z.object({
      maskedMobileNumber: z.string(),
    }),
  );

export const resendForgotPasswordOTP = oc
  .route({
    method: "POST",
    path: "/auth/forgot-password/resend-otp",
    successStatus: 200,
  })
  .input(z.object({}))
  .output(
    z.object({
      maskedMobileNumber: z.string(),
    }),
  );

export const resetPassword = oc
  .route({
    method: "POST",
    path: "/auth/forgot-password/reset",
    successStatus: 201,
  })
  .input(
    z.object({
      otp: z.string(),
      password: z.string(),
    }),
  )
  .output(
    z.object({
      success: z.literal(true),
    }),
  );

export const logout = oc
  .route({
    method: "POST",
    path: "/auth/logout",
    successStatus: 200,
  })
  .input(z.object({}))
  .output(
    z.object({
      success: z.literal(true),
    }),
  );
