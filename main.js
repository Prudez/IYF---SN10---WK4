// Variable declarations
let name = "Prudence";
let age = 28;
let isStudent = true; // true or false

const birthYear = 1997;

let favoriteColors = ["Royal blue", "Chocolate brown", "Tomato red"];

let today = new Date();

// Logging the values
console.log(`My name is: ${name}`);
console.log(`I am ${age} years old`);
console.log(`I was born in: ${birthYear}`);
console.log(`Am I a student? ${isStudent}`);
console.log(`My favorite colors are: ${favoriteColors}`);
console.log(`Today's date is: ${today}`);

//Data types & Operators
//Basic maths
let a = 9;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);
//Increment/Decrement
let count = 0;
count++;
count--;

//String operations
let firstName = "John";
let lastName = "Doe";

// Concatenation
let fullName = firstName + " " + lastName;

// Template literals (preferred)
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters.`;

// String methods
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(firstName.charAt(0));
console.log(fullName.includes("John"));

//Comparisons & Logical Operations
console.log(5 > 3);
console.log(5 < 3);
console.log(5 === 5);
console.log(5 == "5"); 
console.log(5 !== 3);

console.log(true && true);
console.log(true || false);
console.log(!true);

// Calculations
let currentYear = new Date().getFullYear();
age = currentYear - birthYear;

// Age calculations
let ageInDays = age * 365;
let ageInHours = age * 365 * 24;

// Year turning 100
let yearTurning100 = birthYear + 100;

// Output
console.log(`I am ${age} years old`);
console.log(`I am approximately ${ageInDays} days old`);
console.log(`I am approximately ${ageInHours} hours old`);
console.log(`I will turn 100 in the year ${yearTurning100}`);

//Function declaration
// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Function expression
const add = function(a, b) {
    return a + b;
};

// Arrow function
const multiply = (a, b) => a * b;

// Arrow function with body
const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};