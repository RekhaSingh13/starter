import { InternalServerErrorException } from "@nestjs/common";

export function maskData({
  data,
  char = "*",
  start = 0,
  end = 0,
}: {
  data: string;
  char?: string;
  start?: number;
  end?: number;
}) {
  return (
    data.slice(0, start) +
    char.repeat(data.length - start - end) +
    data.slice(data.length - end)
  );
}

export function invariant(cond: unknown, message: string): asserts cond {
  if (!cond) {
    throw new InternalServerErrorException(message);
  }
}

type Callback<ReturnType> = (error: Error, returnType?: ReturnType) => void;

export function promisify<T>(func: (callback: Callback<T>) => void) {
  return new Promise<T | undefined>((resolve, reject) => {
    func((error, returnType) => {
      if (error) {
        reject(error);
      } else {
        resolve(returnType);
      }
    });
  });
}

export const SECOND = 1000; // milliseconds
export const MINUTE = SECOND * 60;
export const HOUR = MINUTE * 60;
export const DAY = HOUR * 24;

export function last<T>(arr: T[]): T {
  if (arr.length === 0) {
    throw new Error("no elements found");
  }
  return arr[arr.length - 1]!;
}
