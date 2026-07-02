export function generateFibonacci(count: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [0];
  const sequence = [0, 1];
  while (sequence.length < count) {
    sequence.push(
      sequence[sequence.length - 1] + sequence[sequence.length - 2],
    );
  }
  return sequence;
}

export function generatePrimeNumbers(max: number): number[] {
  const primes: number[] = [];
  for (let i = 2; i <= max; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes.push(i);
  }
  return primes;
}
