export const urlAlphabet: string =
  "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";

export default function nanoid<T extends string>(size = 12): T {
  let id = "";
  const bytes = crypto.getRandomValues(new Uint8Array((size |= 0)));
  while (size--) {
    id += urlAlphabet[bytes[size] & 63];
  }
  return id as T;
}

export function random(bytes: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(bytes));
}

export function customRandom<T extends string>(
  alphabet: string,
  defaultSize: number,
  getRandom: (bytes: number) => Uint8Array,
): () => T {
  if (alphabet.length > 256) {
    throw new Error("Alphabet must contain 256 symbols or less");
  }

  const mask = (2 << Math.floor(Math.log2(alphabet.length - 1))) - 1;
  const step = Math.ceil((1.6 * mask * defaultSize) / alphabet.length);

  return () => {
    let id = "";
    while (true) {
      const bytes = getRandom(step);
      for (let i = 0; i < step; i++) {
        const byte = bytes[i] & mask;
        if (byte < alphabet.length) {
          id += alphabet[byte];
          if (id.length === defaultSize) {
            return id as T;
          }
        }
      }
    }
  };
}

export function customAlphabet<T extends string>(
  alphabet: string,
  size = 21,
): (size?: number) => T {
  return customRandom(alphabet, size | 0, random);
}
