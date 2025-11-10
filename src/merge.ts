export function merge(numbers: number[], bits: number = 10): bigint {
  let result = BigInt(0);
  for (const n of numbers) {
    result = (result << BigInt(bits)) | BigInt(n);
  }
  return result;
}

export function unmerge(value: bigint, count: number, bits: number = 10): number[] {
  const mask = (BigInt(1) << BigInt(bits)) - BigInt(1);
  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    result.unshift(Number(value & mask));
    value >>= BigInt(bits);
  }
  return result;
}

export function bigintsToVariableBuffer(arr: bigint[]): Buffer {
  const chunks: Buffer[] = [];
  for (const n of arr) {
    const bytes: number[] = [];
    let x = n;
    while (x > BigInt(0)) {
      bytes.unshift(Number(x & BigInt(0xff)));
      x >>= BigInt(8);
    }
    const len = Buffer.from([bytes.length]);
    chunks.push(len, Buffer.from(bytes));
  }
  return Buffer.concat(chunks);
}
