import NodeRSA from "node-rsa";
import { BadRequestException, Logger } from "@nestjs/common";

const logger = new Logger("Crypto");

export function decipherMessageRSA<T extends Record<string, string>>(
  cipherText: string,
  key: string,
) {
  const rsa = new NodeRSA(Buffer.from(key, "base64"), "pkcs1-der", {
    encryptionScheme: "pkcs1",
    // Setting environment to 'browser' to avoid native crypto usage in Node.js
    // Using native crypto for "PKCS1" padding gives CVE-2023-46809
    // https://github.com/nodejs/node/issues/52017#issuecomment-1987369610
    environment: "browser",
  });
  try {
    const decryptedMessage = rsa.decrypt(cipherText, "utf8");
    return JSON.parse(decryptedMessage) as T;
  } catch (error) {
    logger.error("Failed to decrypt message", error);
    throw new BadRequestException("Failed to decrypt message");
  }
}

export function encryptMessage(text: string, key: string) {
  const rsa = new NodeRSA(Buffer.from(key, "base64"), "pkcs1-der", {
    encryptionScheme: "pkcs1",
    // Setting environment to 'browser' to avoid native crypto usage in Node.js
    // Using native crypto for "PKCS1" padding gives CVE-2023-46809
    // https://github.com/nodejs/node/issues/52017#issuecomment-1987369610
    environment: "browser",
  });
  try {
    const message = rsa.encrypt(text, "base64");
    return message;
  } catch (error) {
    logger.error("Failed to encrypt message", error);
    throw new BadRequestException("Failed to encrypt message");
  }
}
