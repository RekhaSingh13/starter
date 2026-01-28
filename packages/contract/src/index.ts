import { oc } from "@orpc/contract";
import {
  getUserContract,
  createUser,
  getCurrentUser,
  updateUser,
  changePassword,
  type UserSchema,
} from "./user.contract.js";
import {
  loginNonce,
  login,
  initiateForgotPassword,
  resendForgotPasswordOTP,
  resetPassword,
  logout,
} from "./auth.contract.js";

export {
  getUserContract,
  createUser,
  getCurrentUser,
  updateUser,
  changePassword,
  type UserSchema,
};
export {
  loginNonce,
  login,
  initiateForgotPassword,
  resendForgotPasswordOTP,
  resetPassword,
  logout,
};

export const router = oc.router({
  user: {
    create: createUser,
    get: getUserContract,
    getCurrent: getCurrentUser,
    update: updateUser,
    changePassword: changePassword,
  },
  auth: {
    loginNonce,
    login,
    initiateForgotPassword,
    resendForgotPasswordOTP,
    resetPassword,
    logout,
  },
});

export type AppRouter = typeof router;
