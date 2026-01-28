/**
 * Password requirements:
 * - At least 8 characters
 * - 1 uppercase letter
 * - 1 lowercase letter
 * - 1 number
 * - 1 special character (@$!%*?&)
 */
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
export const MAX_ATTEMPTS = 2;
export const OTP_EXPIRE_MINUTES = 5;
export const OTP_COOKIE_MAX_AGE = 1000 * 60 * OTP_EXPIRE_MINUTES;
export const FORGOT_TOKEN_COOKIE = "forgot_token";
export const VENUE_MANAGER_LOGIN_COOKIE = "venue_login_token";
export const MINUTE = 60 * 1000;
