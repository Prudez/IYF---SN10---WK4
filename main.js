// ============================================================
// TASK 7.1 - Variables (your code, kept as-is ✅)
// ============================================================
let name = "Prudence";
let age = 28;
let isStudent = true;
const birthYear = 1997;
let favoriteColors = ["Royal blue", "Chocolate brown", "Tomato red"];
let today = new Date();

console.log(`My name is: ${name}`);
console.log(`I am ${age} years old`);
console.log(`I was born in: ${birthYear}`);
console.log(`Am I a student? ${isStudent}`);
console.log(`My favorite colors are: ${favoriteColors}`);
console.log(`Today's date is: ${today}`);

// ============================================================
// TASK 7.2 - Data Types & Operators (your code, kept as-is ✅)
// ============================================================
let a = 9;
let b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);

let count = 0;
count++;
count--;

let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters.`;

console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(firstName.charAt(0));
console.log(fullName.includes("John"));

console.log(5 > 3);
console.log(5 < 3);
console.log(5 === 5);
console.log(5 == "5");
console.log(5 !== 3);
console.log(true && true);
console.log(true || false);
console.log(!true);

let currentYear = new Date().getFullYear();
age = currentYear - birthYear;
let ageInDays = age * 365;
let ageInHours = age * 365 * 24;
let yearTurning100 = birthYear + 100;

console.log(`I am ${age} years old`);
console.log(`I am approximately ${ageInDays} days old`);
console.log(`I am approximately ${ageInHours} hours old`);
console.log(`I will turn 100 in the year ${yearTurning100}`);

// ============================================================
// TASK 7.3 - Functions
// ============================================================

// Exercise 1 (your code, kept as-is ✅)
function greet(personName) {
    return `Hello, ${personName}!`;
}
const addNums = function(a, b) { return a + b; };
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) return "Cannot divide by zero";
    return a / b;
};

// Exercise 2 - The 5 required functions ✅
function calculateArea(width, height) {
    return width * height;
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function isEven(number) {
    return number % 2 === 0;
}

function getInitials(fullName) {
    // Split the name into words, then take the first letter of each
    return fullName
        .split(" ")
        .map(word => word[0].toUpperCase())
        .join("");
}

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(calculateArea(5, 10));           // 50
console.log(celsiusToFahrenheit(100));       // 212
console.log(isEven(4));                      // true
console.log(getInitials("Prudence Doe"));    // PD
console.log(reverseString("hello"));         // olleh

// Exercise 3 - Default Parameters
function greetWithDefault(personName = "Guest", greetingWord = "Hello") {
    return `${greetingWord}, ${personName}!`;
}

console.log(greetWithDefault());                   // Hello, Guest!
console.log(greetWithDefault("Alice"));            // Hello, Alice!
console.log(greetWithDefault("Bob", "Hi"));        // Hi, Bob!

// calculateTip with default parameter
function calculateTip(bill, tipPercent = 15) {
    return (bill * tipPercent) / 100;
}

console.log(calculateTip(50));       // 7.5  (15% default)
console.log(calculateTip(50, 20));   // 10   (20% tip)

// ============================================================
// TASK 7.4 - Control Flow
// ============================================================

// Exercise 1 - getGrade
function getGrade(score) {
    if (score >= 90) return "A";
    else if (score >= 80) return "B";
    else if (score >= 70) return "C";
    else if (score >= 60) return "D";
    else return "F";
}

console.log(getGrade(95));  // A
console.log(getGrade(73));  // C
console.log(getGrade(55));  // F

// Exercise 2 - getDayName with switch
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0: return "Sunday";
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        default: return "Invalid day";
    }
}

console.log(getDayName(0));  // Sunday
console.log(getDayName(5));  // Friday

// Exercise 3 - Loops

// Print numbers 1-100
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// Print only even numbers 1-50
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}

// FizzBuzz
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}

// Print a triangle of stars
for (let i = 1; i <= 5; i++) {
    console.log("*".repeat(i));
}
// Output:
// *
// **
// ***
// ****
// *****

// ============================================================
// CALCULATOR MINI-PROJECT (Lesson 7 Deliverable)
// ============================================================

function subtract(a, b) { return a - b; }
// (add and multiply already defined above as addNums/multiply)

function modulus(a, b) { return a % b; }
function power(a, b) { return a ** b; }

function calculate(num1, operator, num2) {
    switch (operator) {
        case "+": return num1 + num2;
        case "-": return subtract(num1, num2);
        case "*": return multiply(num1, num2);
        case "/": return divide(num1, num2);   // divide already handles zero!
        case "%": return modulus(num1, num2);
        case "**": return power(num1, num2);
        default: return "Invalid operator";
    }
}

console.log(calculate(10, "+", 5));   // 15
console.log(calculate(10, "-", 5));   // 5
console.log(calculate(10, "*", 5));   // 50
console.log(calculate(10, "/", 5));   // 2
console.log(calculate(10, "/", 0));   // Cannot divide by zero
console.log(calculate(10, "%", 3));   // 1
console.log(calculate(2, "**", 8));   // 256

// ============================================================
// TASK 8.1 - Arrays
// ============================================================

const fruits = ["apple", "banana", "orange"];
const numbers = [1, 2, 3, 4, 5];

console.log(fruits[0]);      // apple
console.log(fruits.length);  // 3

fruits.push("grape");
fruits.unshift("mango");
fruits.pop();
fruits.shift();

// Array methods
numbers.forEach(num => console.log(num * 2));

const doubled = numbers.map(num => num * 2);
const evenNumbers = numbers.filter(num => num % 2 === 0);
const firstEven = numbers.find(num => num % 2 === 0);
const sum = numbers.reduce((total, num) => total + num, 0);

console.log(doubled);       // [2, 4, 6, 8, 10]
console.log(evenNumbers);   // [2, 4]
console.log(firstEven);     // 2
console.log(sum);           // 15
console.log(numbers.includes(3)); // true

// Build tasks
const nums = [3, -1, 7, -4, 12, 2];
const allDoubled = nums.map(n => n * 2);
const noNegatives = nums.filter(n => n >= 0);
const firstOver10 = nums.find(n => n > 10);
const product = nums.reduce((total, n) => total * n, 1);

console.log(allDoubled);    // [6, -2, 14, -8, 24, 4]
console.log(noNegatives);   // [3, 7, 12, 2]
console.log(firstOver10);   // 12
console.log(product);       // -2016

// ============================================================
// TASK 8.2 - Objects
// ============================================================

const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isStudent: false,
    hobbies: ["reading", "coding", "gaming"],
    address: { city: "Nairobi", country: "Kenya" }
};

console.log(person.firstName);
console.log(person["lastName"]);
console.log(person.address.city);

person.age = 31;
person.email = "john@example.com";
delete person.isStudent;

// Object with methods
const calculator = {
    add: function(a, b) { return a + b; },
    subtract(a, b) { return a - b; },
    multiply: (a, b) => a * b
};

console.log(calculator.add(5, 3));       // 8
console.log(calculator.subtract(5, 3));  // 2

// Object iteration
const scores = { math: 95, english: 88, science: 92 };

console.log(Object.keys(scores));    // ["math", "english", "science"]
console.log(Object.values(scores));  // [95, 88, 92]
console.log(Object.entries(scores));

for (const [subject, score] of Object.entries(scores)) {
    console.log(`${subject}: ${score}`);
}

// ============================================================
// TASK 8.3 - Array of Objects
// ============================================================

const students = [
    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];

const names = students.map(s => s.name);
const highAchievers = students.filter(s => s.grade > 80);
const charlie = students.find(s => s.name === "Charlie");
const avgGrade = students.reduce((total, s) => total + s.grade, 0) / students.length;
const csMajors = students.filter(s => s.major === "CS");
const sortedByGrade = [...students].sort((a, b) => b.grade - a.grade);
const hasTopStudent = students.some(s => s.grade > 90);
const allPassing = students.every(s => s.grade >= 60);

console.log(names);
console.log(highAchievers);
console.log(charlie);
console.log(avgGrade);
console.log(csMajors);
console.log(sortedByGrade);
console.log(hasTopStudent);
console.log(allPassing);

// ============================================================
// GRADE TRACKER MINI-PROJECT (Lesson 8 Deliverable)
// ============================================================

const gradeTracker = {
    students: [],

    addStudent(name, grades) {
        this.students.push({ name, grades });
    },

    getStudent(name) {
        return this.students.find(s => s.name === name) || null;
    },

    getStudentAverage(name) {
        const student = this.getStudent(name);
        if (!student) return null;
        const gradeValues = Object.values(student.grades);
        const sum = gradeValues.reduce((total, g) => total + g, 0);
        return Math.round((sum / gradeValues.length) * 100) / 100;
    },

    getSubjectAverage(subject) {
        const studentsWithSubject = this.students.filter(s => s.grades[subject] !== undefined);
        if (studentsWithSubject.length === 0) return null;
        const sum = studentsWithSubject.reduce((total, s) => total + s.grades[subject], 0);
        return Math.round((sum / studentsWithSubject.length) * 100) / 100;
    },

    getTopStudent() {
        return this.students.reduce((top, s) => {
            return this.getStudentAverage(s.name) > this.getStudentAverage(top.name) ? s : top;
        }).name;
    },

    getStrugglingStudents() {
        return this.students
            .filter(s => this.getStudentAverage(s.name) < 70)
            .map(s => s.name);
    },

    getLetterGrade(score) {
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
    },

    generateReportCard(name) {
        const student = this.getStudent(name);
        if (!student) return "Student not found";
        const avg = this.getStudentAverage(name);
        const letter = this.getLetterGrade(avg);
        let report = `--- Report Card: ${name} ---\n`;
        for (const [subject, score] of Object.entries(student.grades)) {
            report += `${subject}: ${score} (${this.getLetterGrade(score)})\n`;
        }
        report += `Average: ${avg} | Letter Grade: ${letter}`;
        return report;
    }
};

gradeTracker.addStudent("Alice", { math: 95, english: 88, science: 92 });
gradeTracker.addStudent("Bob", { math: 72, english: 85, science: 78 });
gradeTracker.addStudent("Charlie", { math: 60, english: 65, science: 58 });

console.log(gradeTracker.getStudentAverage("Alice"));    // 91.67
console.log(gradeTracker.getSubjectAverage("math"));     // 75.67
console.log(gradeTracker.getTopStudent());               // Alice
console.log(gradeTracker.getStrugglingStudents());       // ["Charlie"]
console.log(gradeTracker.generateReportCard("Alice"));

// ============================================================
// DAILY CHALLENGES
// ============================================================

// Day 1: FizzBuzz (already done in Task 7.4 above ✅)

// Day 2: Reverse a String
function reverseStr(str) {
    // Method 1 - loop
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
function reverseStrBuiltIn(str) {
    // Method 2 - built-in methods
    return str.split("").reverse().join("");
}
console.log(reverseStr("hello"));           // olleh
console.log(reverseStrBuiltIn("hello"));    // olleh

// Day 3: Find Largest Number
function findLargest(arr) {
    // Using a loop (as required - no Math.max)
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) largest = arr[i];
    }
    return largest;
}
function findLargestReduce(arr) {
    // Using reduce
    return arr.reduce((max, num) => num > max ? num : max, arr[0]);
}
console.log(findLargest([3, 1, 9, 2, 7]));         // 9
console.log(findLargestReduce([3, 1, 9, 2, 7]));   // 9

// Day 4: Remove Duplicates
function removeDuplicatesSet(arr) {
    return [...new Set(arr)];
}
function removeDuplicatesFilter(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}
console.log(removeDuplicatesSet([1, 2, 2, 3, 4, 4, 5]));     // [1, 2, 3, 4, 5]
console.log(removeDuplicatesFilter([1, 2, 2, 3, 4, 4, 5]));  // [1, 2, 3, 4, 5]

// Day 5: Palindrome Checker
function isPalindrome(str) {
    // Remove spaces and make lowercase
    const cleaned = str.toLowerCase().replace(/\s/g, "");
    return cleaned === cleaned.split("").reverse().join("");
}
console.log(isPalindrome("racecar"));                          // true
console.log(isPalindrome("hello"));                            // false
console.log(isPalindrome("A man a plan a canal Panama"));      // true