export type SessionPayload = {
  id: string;
  userId: string;
};

export type EncryptedPasswordPayload = {
  message: string;
  nonce?: string;
};

export type ForgotPasswordPayload = {
  otpId: string;
  resetPasswordTokenId: string;
  userId: string;
};
