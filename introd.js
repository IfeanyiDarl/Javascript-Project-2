// ES6
// template literals

let name_1 = "Precious";
// using normal quotes
console.log("Hello" + ",How are you");
// using ESG template literals
console.log(`Hello ${name_1}, How are you`);
// ternary operator
let age_3 = 15;
let result =
   (age_3 >=18) ? "You are Eligible to vote" : "You are not eligible to vote yet"
// condition ? expression1 : expression2
// program to check pass or fail

// check the condition

// program to check pass or fail
// let marks = prompt ('Enter your marks:');

// check the condition
// let result_2 = ( marks >=40 ) ? 'pass' : 'fail';
// console.log (`You ${result} the exam.`);

// program to check if number is positive, negative or zero
// let a = -1;
// let result_6 = (a===0) ? "zero" : a>0 ? "positive" : "negative";
// console.log(`The number is ${result_6}.`);

// arrow function
// Javascript (ES5)
// function multiply_4() { return 2 * 3;};
// ES6
// const multiply_3 = () => { return 2 * 3;};
// console.log(multiply_3());

// Array functions

// .find()
// .forEach()
// .filter()
// .map()
// .reduce()

const pupils = [
   {id: 1, name: "Precious", score: 90},
   {id: 2, name: "Dixon", score: 39},
   {id: 3, name: "Busari", score: 36},
   {id: 4, name: "Victor", score: 36},
   {id: 5, name: "Mr Ifeanyi", score: 36},
]

// find()
// Find ONE item that matches a condition
const pupil = pupils.find(
   (pupils) => pupils.name === "Busari"
);

console.log(pupil);

const nomenclature = pupils.map(
   (student) => student.name
);
console.log(nomenclature);

//filter
const passedStudents = pupils.filter(
   (student) => student.score >= 80
);

console.log(passedStudents);

// destructuring

// spreading



