
// Reverse a String: Write a function that reverses a given string
function reverseString(str) {
  return str.split('').reverse().join('');
}

// Example usage:
console.log(reverseString("hello")); // Output: "olleh"
console.log(reverseString("JavaScript")); // Output: "tpircSavaJ"




// Count Characters: Create a function that counts the number of characters in a string
function countCharacters(str) {
  return str.length;
}

// Example usage:
console.log(countCharacters("Hello World")); // Output: 11
console.log(countCharacters("JavaScript"));  // Output: 10




// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => {
      // If there's an empty space string (like extra spaces), return it as is
      if (word.length === 0) return word;
      
      // Capitalize first character + keep the rest of the word
      return word[0].toUpperCase() + word.slice(1);
    })
    .join(' ');
}

// Example usage:
console.log(capitalizeWords("hello world from javascript")); 
// Output: "Hello World From Javascript"

console.log(capitalizeWords("coding is fun")); 
// Output: "Coding Is Fun"


