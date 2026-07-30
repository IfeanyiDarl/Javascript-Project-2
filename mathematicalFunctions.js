
// Factorial: Write a function to calculate the factorial of a given number
function factorial(n) {
  // Return error message for negative numbers
  if (n < 0) return "Factorial is not defined for negative numbers";
  
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  
  return result;
}

// Example usage:
console.log(factorial(5)); // Output: 120  (5 * 4 * 3 * 2 * 1)
console.log(factorial(0)); // Output: 1    (0! is always 1)



// Prime Number Check: Create a function to check if a number is prime or not
function isPrime(n) {
  // 1 and numbers less than 1 are not prime
  if (n <= 1) return false;

  // 2 and 3 are prime numbers
  if (n <= 3) return true;

  // Eliminate even numbers and multiples of 3 quickly
  if (n % 2 === 0 || n % 3 === 0) return false;

  // Check factors up to square root of n, stepping by 6
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) {
      return false;
    }
  }

  return true;
}

// Example usage:
console.log(isPrime(11)); // true
console.log(isPrime(4));  // false
console.log(isPrime(1));  // false
console.log(isPrime(29)); // true



// Fibonacci Sequence: Implement a function to generate the Fibonacci sequence up to a given number of terms
function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  // Start with the first two terms
  const sequence = [0, 1];

  for (let i = 2; i < n; i++) {
    // Add the sum of the previous two numbers
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

// Example usage:
console.log(generateFibonacci(8)); 
// Output: [0, 1, 1, 2, 3, 5, 8, 13]

console.log(generateFibonacci(1)); 
// Output: [0]
