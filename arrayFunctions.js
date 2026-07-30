
// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers
// Function to find the maximum value
function findMax(arr) {
  return Math.max(...arr);
}

// Function to find the minimum value
function findMin(arr) {
  return Math.min(...arr);
}

// Example usage:
const numbers = [12, 5, 42, 8, 99, 3];

console.log("Max:", findMax(numbers)); // Output: Max: 99
console.log("Min:", findMin(numbers)); // Output: Min: 3



// Sum of Array: Create a function that calculates the sum of all elements in an array
function sumArray(arr) {
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

// Example usage:
console.log(sumArray([1, 2, 3, 4, 5])); // Output: 15
console.log(sumArray([10, -2, 5]));     // Output: 13



// Filter Array: Implement a function that filters out elements from an array based on a given condition
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

// --- Example Usages ---

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Example 1: Filter even numbers
const evens = filterArray(numbers, num => num % 2 === 0);
console.log(evens); // Output: [2, 4, 6, 8, 10]

// Example 2: Filter numbers greater than 5
const greaterThanFive = filterArray(numbers, num => num > 5);
console.log(greaterThanFive); // Output: [6, 7, 8, 9, 10]

// Example 3: Filter words longer than 4 characters
const words = ["apple", "cat", "banana", "dog", "elephant"];
const longWords = filterArray(words, word => word.length > 4);
console.log(longWords); // Output: ["apple", "banana", "elephant"]



