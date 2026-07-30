// console.log("Hello World!");

// control flows (conditionals) in javascript

// two types of control flows
// 1. conditionals
// 2. loops

// conditional => if else and switch case statements
// if (condition) {
    // execute this code if the condition is true;      
// }
// example
// Suppose you want to go on a vacation that requires 5000 dollars.
// print "You have the money for this trip. Lets go!"
// balance is 7000
// 

let balance = 6000;
if (balance >= 8000) {
    console.log("You have the money for this trip. let's go!");
} else if (balance >= 5000) {
    console.log("You dey manage");
} else if (balance > 3000) {
    console.log("You only have enough money for a staycation");
} else {
    console.log("Nobody poor pass you!");
}

console.log("The end!");


// Switch case statements

let age = 15;
switch (age) {
    case 10:
        console.log("Age is 10");
        break;

    case 20:
        console.log("Age is 20");
        break;

    default:
        console.log("Age is neither 10 or 20");
}

switch (20) {
    case 10 + 10:
        console.log("value is twenty");
        break;
}

switch (0) {
    case 1:
        console.log("value is one");
    case 0:
        console.log("value is zero");
        default:
        console.log("No matching case");
}

let myfood = "Banana";

if (myfood === "Banana" || myfood === "Apple") {
    console.log("Eat fruits everyday to keep you healthy");
}

if (myfood === "Chocolate Cake") {
    console.log("Enjoy the sweet treat!");
} 

// A primary school is giving different rewards based on the student's grade:
// Students that got an A will get a Chocolate
// Students that got a B will get a Cookie
// Students that got a C will get a Candy
// For any other value, print "No reward to give!"
// Create a variable named grade that will store the student's grade.

// Example Output:
// You got an A, so here is a Chocolate for you!
// You got a B, so here is a Cookie for you!
// You got a C, there is room for improvement, and here's your candy!


// Creating a variable to store the student's grade
let grade = 'A'; // I can change this to 'B', 'C', or any other value to test

// To determine the reward based on the grade
switch (grade) {
  case 'A':
    console.log("You got an A, so here is a Chocolate for you!");
    break;
  case 'B':
    console.log("You got a B, so here is a Cookie for you!");
    break;
  case 'C':
    console.log("You got a C, there is room for improvement, and here's your candy!");
    break;
  default:
    console.log("No reward to give!");
}


Fast food combo

A restaurant serves a side depending on the meal chosen. Create a variable named meal.

Burger  ----> "One Burger coming up with fries!"
Pizza ----> "One Pizza coming up with garlic bread!"
Salad ----> "One Salad coming up with a side of fruit!"
Any other value ----> "That meal is not on our menu!"

// Create a variable to store the meal choice
let meal = "Burger"; // You can change this to "Pizza", "Salad", or anything else to test

// Determine the response based on the meal
switch (meal) {
  case "Burger":
    console.log("One Burger coming up with fries!");
    break;
  case "Pizza":
    console.log("One Pizza coming up with garlic bread!");
    break;
  case "Salad":
    console.log("One Salad coming up with a side of fruit!");
    break;
  default:
    console.log("That meal is not on our menu!");
}

// Solve with if else statements
// Create a variable to store the meal choice
let meal = "Burger"; // Change this to "Pizza", "Salad", etc., to test different outcomes

// Check the meal choice and print the correct message
if (meal === "Burger") {
  console.log("One Burger coming up with fries!");
} else if (meal === "Pizza") {
  console.log("One Pizza coming up with garlic bread!");
} else if (meal === "Salad") {
  console.log("One Salad coming up with a side of fruit!");
} else {
  console.log("That meal is not on our menu!");
}



// For Loop
for(let x=0; x < 10; x++) {
    console.log(x);
}


let heads = 0;
let tails = 0;
for (x = 0; x <=10; x++) {
    if (Math.random() < 0.5) {
        tails++;
    } else {
        heads++;
    }
}
console.log("Tossed the coin ten times");
console.log(`Number of heads: ${heads}`);
console.log(`Number of tails: ${tails}`);

// if you don't know how many times you need to flip coin (iterate), while loop is the best option.

let mile = 0;
while (mile < 6) {
    console.log(`The value of i = ${mile}`);
    mile++;
}


let flips = 0;
let isHead = false;
while (!isHead) {
    flips++;
    isHead = (Math.random() < 0.5);         
}
console.log(`It took ${flips} flips to land on heads.`);


// You have #500 in savings. Every week you add #200. You want to know how many weeks it takes to reach #2000.
// Write a program that:
//Starts with a savings variable at 500 and a weeks counter at 0.
// Uses a while loop to keep adding 200 to savings each week, counting the weeks as it goes.
// Stops as soon as savings reaches 2000 or more.
// Prints how many weeks it took and the final amount.
// Print the savings at the end of the week.

let savings = 500;
let weeks = 0;

while (savings < 2000) {
    savings = savings + 200;
    weeks++;
    console.log(`Week ${weeks}: $${savings}`);
}
console.log(`It took ${weeks} weeks to reach $${savings}.`);



// functions
function greet() {
    console.log("Hello, World!");
}
greet();


// fxn parameters and arguments
//  parameters are variables that are passed into a function, while arguments are the actual values that are passed into the function when it is called.

function greet(name) {
    console.log("Hello, " + name + "!");
}
// this is how you call a parameter
greet("Bob");

function addition(z, y) {
  let sum = z + y;
    return sum;
} 
let result = addition(5, 6);
console.log(result);



function regards(name = "victor") {
    console.log("Best regards, " + name + "!");
    console.log("you guide gan!.");
}
regards(); // Calls the function with the default parameter
// regards("Alice"); // Calls the function with a specific argument

function forecast(weather,name = "victor"){
console.log(`Hi, ${name}!`);
console.log(`It's ${weather} today, right?`);

} 
forecast("rainy", "dickson");


// return statement
function checkage(age) {
    if (age >= 18) {
      return "You may get a car license.";
    }
    return "You are not old enough to get a car license.";
   }

   console.log(checkage(20)); 
   console.log(checkage(15));


   // write a program that print a half pyraid using asterisks as show below
// *
// **
// *
// **
// ***
for (let row = 1; row <= 5; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += "*";
  }
  console.log(line);
}

// class work
// ***
// **
// *
// **
// *


function add(a, b) {
  return a + b;
}
add(2, 3);
add(2, 3, 4, 5); // This will ignore the extra arguments and only use the first two

function add(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log(add(2, 3)); // 5
console.log(add(2, 3, 4, 5)); // 14
console.log(add(1, 2, 3, 4, 5)); // 15

// Arrow functions
function plusTwo(num) {
    return num + 2;
}
console.log(plusTwo(10)); // 12

// assign it to a const, remove the name from 'function'
const plusTwo = function(num) {
    return num + 2;
}

// delete the word 'function' and add the arrow '=>' after the brackets
const plusTwo = (num) => {
    return num + 2;
}

const plusTwo = (num) => num + 2; // implicit return

console.log(plusTwo(10)); // 12
console.log(plusTwo(67)); // 69

const greetings = () => console.log("Hello, World!");
greetings(); // Hello, World!

const greetings = () => {
    console.log("Hello, World!");
    console.log("How are you?");
}

const greetings = (name, age) => `Hello ${name}, you are ${age}!`;
console.log(greetings("Mubarak", 15)); // Hello Mubarak, you are 15!

const printArgs = (...arguments) => console.log(arguments);
printArgs(1, 2, 3);

// Exercise
// Write a function named calculateSquare() that's used to calculate the area and perimeter of a square shape.
// The function accepts one parameter: the side of the square.
// The formula to calculate the area is side * side, and the formula to calculate the perimeter is 4 * side.
// The output shows the size of the square, its area, and its perimeter as follows:
// The square side is 8
// The area of the square is 64
// The perimeter of the square is 32 

// Write a function named calculateSquare
function calculateSquare(side) {
  // Calculate area (side * side)
  let area = side * side;
  
  // Calculate perimeter (4 * side)
  let perimeter = 4 * side;
  
  // Print the outputs as specified
  console.log(`The square side is ${side}`);
  console.log(`The area of the square is ${area}`);
  console.log(`The perimeter of the square is ${perimeter}`);
}

// Example usage:
calculateSquare(8);


// Objects in JavaScript
// An object is a special data type that allows you to store more thab one value, just like an array.
// An object is a collection of properties, and a property is an association between a name (or key) and a value.
// Objects are used to store data in key-value pairs.

let array = ["Victor", "Busari", "Precious", "Dicskon", "Mr Ifeanyi"];

let bookTitle = "Javascript Introduction";
let bookAuthor = "Nathan Sebhastian";

let myBook = ["JavaScript Introduction", "Nathan Sebhastian"];

let myBook = {
    title: "JavaScript Introduction",
    author: "Nathan Sebhastian"
};
// key-value

let myBook = {
    title: "JavaScript Introduction",
    author: "Nathan Sebhastian",
    describe: function() {
        console.log('Book title: ${this.title}');
        console.log('Book author: ${this.author}');
    },
},

console.log(myBook.title); // JavaScript Introduction
console.log(myBook.author); // Nathan Sebhastian
console.log(myBook.describe()); // Book title: JavaScript Introduction, Book author: Nathan Sebhastian

// Add a new property

// add release year property
myBook.year = 2023;

// add publisher property
myBook.publisher = "CodewithNathan";

console.log(myBook);

// T o check of a property or a key exists
console.log('publisher' in myBook); // true
console.log('color' in myBook); // false

delete myBook.author; // delete the author property
console.log(myBook); // author property is removed


// ES6
// template literals

let name_1 = "Precious";
// using normal quotes
console.log("Hello" + ",How are you");
// using ESG template literals
console.log('Hello ${name_1}, How are you');

