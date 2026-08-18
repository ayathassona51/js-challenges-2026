// Section 1: console.log & Comments

// 1
console.log("Hello JavaScript World");

// 2
// this is a single line comment
/*
  this is a
  multi line comment
*/

// 3
console.log("Nader", 25, "Palestine");

// 4-5
console.log("5" + 5);        // "55"
console.log(10 + 20 + "30"); // "3030"

// Section 2: var, let, const

// 6
var x = 5;
x = 10;
console.log(x); // 10

// 7
let y = 5;
y = 10;
console.log(y); // 10

// 8
const PI = 3.14;
// PI = 3.14159; // TypeError: Assignment to constant variable.

// 9
var globalVar = "global";
if (true) {
  var insideBlock = "var leaks";
  let blockScoped = "let stays";
  console.log(insideBlock);
  console.log(blockScoped);
}
console.log(insideBlock); // works
// console.log(blockScoped); // ReferenceError

// 10
const city = "Paris";
// city = "London"; // TypeError

// Section 3: Data Types

// 11-12
let myNumber = 25;
let myString = "Hello";
let myBoolean = true;
let myUndefined;
let myNull = null;

console.log(typeof myNumber);    // "number"
console.log(typeof myString);    // "string"
console.log(typeof myBoolean);   // "boolean"
console.log(typeof myUndefined); // "undefined"
console.log(typeof myNull);      // "object"

// 13
console.log(typeof null); // "object"

// 14
let colors = ["red", "green", "blue"];
console.log(colors[1]); // "green"

// 15
let person = { name: "Nader", age: 25, job: "Developer" };
console.log(person);
console.log(person.name);

// Section 4: Arithmetic Operators

// 16
console.log((15 + 3) * 2 - 8 / 4); // 34

// 17
let num = 7;
if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

// 18
function calculate(a, b) {
  console.log("Sum:", a + b);
  console.log("Difference:", a - b);
  console.log("Product:", a * b);
}
calculate(10, 4);

// 19
console.log(5 + 10 * 2); // 25

// 20
let a1 = 5, b1 = 5, c1 = 5;
a1 = a1 + 1;
b1 += 1;
c1++;
console.log(a1, b1, c1); // 6 6 6

// Section 5: Assignment Operators

// 21
let num2 = 10;
num2 += 5; console.log(num2); // 15
num2 -= 3; console.log(num2); // 12
num2 *= 2; console.log(num2); // 24
num2 /= 4; console.log(num2); // 6
num2 %= 4; console.log(num2); // 2

// 22
let x2 = 5;
x2 += 10;
x2 -= 3;
x2 *= 2;
console.log(x2); // 24

// 23
let greeting = "Hello";
greeting += " World";
console.log(greeting); // "Hello World"

// 24
let n2 = 4;
n2 **= 2;
console.log(n2); // 16

// Section 6: Comparison Operators

// 25-26
console.log(5 == "5");  // true
console.log(5 === "5"); // false

// 27
let value = 25;
if (value > 10 && value < 50) {
  console.log("Value is between 10 and 50");
}

// 28
console.log(10 != "10");  // false
console.log(10 !== "10"); // true

// Section 7: Logical & String Operators

// 29
let age2 = 30;
if (age2 >= 18 && age2 <= 60) {
  console.log("Age is within range");
}

// 30
let s1 = "JavaScript";
let s2 = "is fun";
console.log(s1 + " " + s2);
console.log(`${s1} ${s2}`);
